"""Smoke test a local or deployed Kotonoha site using an isolated Playwright context."""
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:18639/"
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge" if sys.platform == "win32" else None)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.set_default_timeout(15000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
    page.goto(base, timeout=45000, wait_until="domcontentloaded")
    page.wait_for_selector(".hero")
    page.click('[data-audio="sea"]')
    page.wait_for_function("audio.currentTime > 0")
    clips = page.evaluate("""async () => {
        const ctx = new AudioContext();
        const checks = await Promise.all(lines.map(async ([id, , jp, ro]) => {
            if (jp.split('/').length !== ro.split('/').length) throw Error(id + ': reading');
            const response = await fetch('audio/' + id + '.mp3');
            const data = await ctx.decodeAudioData(await response.arrayBuffer());
            if (data.duration < .2 || !data.getChannelData(0).some(x => Math.abs(x) > .01))
                throw Error(id + ': empty recording');
            return data.duration;
        }));
        await ctx.close();
        return checks;
    }""")
    print(len(clips), "recordings decoded,", round(sum(clips), 1), "seconds")
    page.click(".hero .cta")
    page.wait_for_selector('[data-audio="pro1"]')
    assert len(clips) == 175
    assert page.locator(".line").count() == 54
    assert not page.locator(".cn:visible,.roma:visible").count()
    assert page.locator("rt:visible").count()
    page.click("header [data-option=cn]")
    assert "车站" in page.inner_text("[data-line=pro1] .cn")
    assert not page.locator(".roma:visible").count()
    page.reload()
    page.wait_for_selector("[data-line=pro1] .cn")
    page.click(".readingTools [data-option=roma]")
    page.click("header [data-option=cn]")
    assert page.locator(".line .roma:visible").count() == 54
    assert page.locator(".cn:visible").count() == 0
    page.click(".readingTools [data-option=roma]")
    page.click(".line .seg")
    assert "駅" in page.inner_text("#inside")
    assert not page.locator("#inside .cn:visible").count()
    page.click("#close")
    anchor = page.locator("[data-line=pro29]")
    anchor.evaluate("el=>window.scrollBy(0,el.getBoundingClientRect().top)")
    page.evaluate("window.scrollBy(0,-90)")
    y = anchor.bounding_box()["y"]
    for _ in range(2):
        page.click("header [data-option=cn]")
        assert abs(anchor.bounding_box()["y"] - y)<3
    page.click("a[href='#lesson']")
    for path, total, first in [("patterns",15,"train1"),("diary",20,"bag1"),("grammar",30,"ink1")]:
        page.wait_for_selector(f"[data-line={first}]")
        assert page.locator(".line").count()==total
        assert page.locator(".cn:visible,.roma:visible").count()==0
        if first!="ink1":
            page.click(f"[data-star={first}]")
        page.click(f".tabs a[href='#{path}']")
    page.wait_for_selector("[data-line=grammar19]")
    assert page.locator('.novel h3').count()==6
    assert page.locator('.cn:visible').count()==0
    page.click(".novel details summary")
    page.click('[data-list="before now"]')
    page.wait_for_function("playing==='now'")
    assert "停止" in page.inner_text('[data-list="before now"]')
    page.click('[data-list="before now"]')
    assert page.evaluate("audio.paused")
    page.click("nav a[href='#lex']")
    page.fill("#search", "ウミ")
    assert page.locator(".tile").count()==1
    page.click(".tile .icon")
    page.click(".tile button:first-child")
    assert "名詞" in page.inner_text("#inside .word")
    page.click("#close")
    page.fill("#search", "生")
    assert page.locator(".tile").count()>=5
    page.click("a[href='#forms']")
    page.select_option("#base","2")
    page.select_option("#tone","0")
    assert page.locator("#forms dd").nth(3).text_content() == "来こなかった"
    page.click("nav a[href='#shelf']")
    journal = "初めまして。\n<em>海 & 夏</em>"
    page.fill("#journal",journal)
    page.reload()
    assert page.input_value("#journal")==journal
    assert page.locator(".tile").count()==1
    assert page.locator(".line").count()==2
    assert page.get_attribute(".cta","href")=="#grammar"
    page.click('a[href="#read/stars/0"]')
    page.wait_for_selector('.reader [data-star="bag1"]')
    page.keyboard.press("ArrowRight")
    page.wait_for_selector('.reader [data-star="train1"]')
    page.keyboard.press("f")
    assert not page.locator(".reader rt:visible").count()
    page.keyboard.press("r")
    page.keyboard.press("t")
    assert page.locator(".reader .cn").is_visible()
    assert page.locator(".reader .roma").is_visible()
    page.click("#repeat")
    page.wait_for_function("playing==='train1' && audio.currentTime>0")
    page.keyboard.press("ArrowLeft")
    page.wait_for_function("playing==='bag1' && audio.currentTime>0")
    page.click("#repeat")
    page.click(".reader [data-star='bag1']")
    page.wait_for_selector('.reader [data-star="train1"]')
    page.click(".reader [data-star='train1']")
    page.wait_for_selector("#journal")
    print("Passed playback, continuous listening, settings, lexicon, forms, journal and reading")
    assert not page.evaluate("""() => {
        const failures = [];
        for (const [id, , text] of lines) {
            text.split('/').forEach((part, i) => {
                explain(id, i);
                if (/undefined|\\[|\\]/.test(inside.textContent)) failures.push([id, i]);
                panel.close();
            });
        }
        words.forEach((w, i) => {
            word(i);
            if (/undefined|\\[|\\]/.test(inside.textContent)) failures.push(w[0]);
            panel.close();
        });
        return failures;
    }""")
    page.click('footer a[href="particles.html"]')
    page.wait_for_selector("#tabs button")
    page.click('a[href="./#course"]')
    page.wait_for_selector(".plan")
    assert page.locator(".plan span").count() == 25
    assert not errors, errors
    print("Passed all word and sentence panels, legacy lesson and 25-unit outline")
    browser.close()

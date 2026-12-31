"""Smoke test a local or deployed Kotonoha site using an isolated Playwright context."""
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:18639/"
errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge" if sys.platform == "win32" else None)
    page = browser.new_page(viewport={"width": 390, "height": 844})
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
    page.wait_for_selector('[data-audio="who"]')
    page.click('a[href="#lesson"]')
    page.wait_for_selector('[data-star="ask"]')
    page.click('.line .seg')
    assert "海" in page.inner_text("#inside")
    page.click("#close")
    for key in ("sea", "ask"):
        page.click(f'[data-star="{key}"]')
    page.click("#prefs")
    page.click('#inside [data-option="ruby"]')
    page.click("#close")
    page.reload()
    page.wait_for_selector(".line .seg")
    assert not page.locator(".line rt").first.is_visible()
    page.click("nav a[href='#lex']")
    page.fill("#search", "ウミ")
    assert page.locator(".tile").count() == 1
    page.click(".tile .icon")
    page.click(".tile button:first-child")
    assert "名词" in page.inner_text("#inside .word")
    page.click("#close")
    page.fill("#search", "生")
    assert page.locator(".tile").count() == 5
    page.click("a[href='#forms']")
    page.select_option("#base", "2")
    page.select_option("#tone", "0")
    assert "来なかった" in page.inner_text("#forms")
    page.click('a[href="#patterns"]')
    page.wait_for_selector('[data-audio="before"]')
    page.click('[data-list="before now"]')
    page.wait_for_function("playing==='now'")
    assert "停止连播" in page.inner_text('[data-list="before now"]')
    page.click('[data-list="before now"]')
    assert page.evaluate("audio.paused")
    page.click('a[href="#diary"]')
    journal = "初めまして。\n<em>海 & 夏</em>"
    page.fill("#journal", journal)
    page.reload()
    assert page.input_value("#journal") == journal
    page.click("nav a[href='#shelf']")
    assert page.inner_text(".entry") == journal
    assert page.locator(".tile").count() == 1
    assert page.locator(".line").count() == 2
    assert page.get_attribute(".cta", "href") == "#diary"
    page.click('a[href="#read/stars/0"]')
    page.wait_for_selector('.reader [data-star="ask"]')
    page.keyboard.press("ArrowRight")
    page.wait_for_selector('.reader [data-star="sea"]')
    page.keyboard.press("f")
    page.wait_for_selector(".reader rt")
    page.keyboard.press("r")
    page.keyboard.press("t")
    assert not page.locator(".reader .cn").is_visible()
    assert not page.locator(".reader .roma").is_visible()
    page.click("#repeat")
    page.wait_for_function("playing==='sea' && audio.currentTime>0")
    page.keyboard.press("ArrowLeft")
    page.wait_for_function("playing==='ask' && audio.currentTime>0")
    page.click("#repeat")
    page.click(".reader [data-star='ask']")
    page.wait_for_selector('.reader [data-star="sea"]')
    page.click(".reader [data-star='sea']")
    page.wait_for_selector(".entry")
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

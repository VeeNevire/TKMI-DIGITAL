from pathlib import Path

from playwright.sync_api import sync_playwright


output = Path(r"C:\Users\bayuf\AppData\Local\Temp\opencode")

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    console_errors = []

    for name, width, height in (
        ("desktop", 1440, 1000),
        ("mobile", 390, 844),
    ):
        page = browser.new_page(viewport={"width": width, "height": height})
        page.on(
            "console",
            lambda message: console_errors.append(message.text)
            if message.type == "error"
            else None,
        )
        page.goto("http://tkmi.test/login")
        page.wait_for_load_state("networkidle")

        if "/login" in page.url:
            page.get_by_label("Email").fill("admin@example.com")
            page.locator("#password").fill("password")
            page.get_by_role("button", name="Masuk", exact=True).click()
            page.wait_for_url("**/dashboard")
            page.wait_for_load_state("networkidle")

        page.wait_for_timeout(2000)

        if name == "mobile":
            page.get_by_role("button", name="Buka menu").click()
            page.get_by_text("Executive Dashboard", exact=True).wait_for(state="visible")
            page.get_by_role("button", name="Tutup menu", exact=True).click()

        page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
        page.wait_for_timeout(1500)
        page.screenshot(path=str(output / f"tkmi-dashboard-{name}.png"), full_page=True)
        overflow = page.evaluate(
            "document.documentElement.scrollWidth > document.documentElement.clientWidth"
        )
        print(f"{name}: url={page.url}, horizontal_overflow={overflow}")
        print(
            f"{name}_dimensions="
            + str(
                page.evaluate(
                    """({
                        clientWidth: document.documentElement.clientWidth,
                        scrollWidth: document.documentElement.scrollWidth,
                        bodyWidth: document.body.getBoundingClientRect().width,
                        mainWidth: document.querySelector('main').getBoundingClientRect().width,
                        mainChildren: Array.from(document.querySelector('main').children).map((element) => ({
                            className: String(element.className).slice(0, 80),
                            rect: {
                                x: Math.round(element.getBoundingClientRect().x),
                                y: Math.round(element.getBoundingClientRect().y),
                                width: Math.round(element.getBoundingClientRect().width),
                                height: Math.round(element.getBoundingClientRect().height)
                            },
                            opacity: getComputedStyle(element).opacity,
                            display: getComputedStyle(element).display
                        }))
                    })"""
                )
            )
        )
        if overflow:
            offenders = page.evaluate(
                """Array.from(document.querySelectorAll('*'))
                    .map((element) => ({
                        tag: element.tagName,
                        className: String(element.className).slice(0, 120),
                        left: Math.round(element.getBoundingClientRect().left),
                        right: Math.round(element.getBoundingClientRect().right),
                        width: Math.round(element.getBoundingClientRect().width)
                    }))
                    .filter((item) => item.right > document.documentElement.clientWidth + 1 || item.left < -1)
                    .slice(0, 20)"""
            )
            print(f"{name}_overflow_elements={offenders}")
        page.close()

    print(f"console_errors={console_errors}")
    browser.close()

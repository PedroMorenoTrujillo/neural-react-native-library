import XCTest

final class ParityTests: XCTestCase {
    func testThemeAndProgress() {
        let app = XCUIApplication(bundleIdentifier: "dev.neural.parity")
        app.launch()
        XCTAssertTrue(app.staticTexts["Nuevo"].waitForExistence(timeout: 12))
        XCTAssertTrue(app.staticTexts["Descarga · 65%"].exists)
        XCTAssertTrue(app.descendants(matching: .any)["Cargando"].exists)
        let change = app.buttons["Change"]
        XCTAssertTrue(change.waitForExistence(timeout: 3))
        change.tap()
        XCTAssertTrue(app.staticTexts["Descarga · 100%"].waitForExistence(timeout: 3))
        app.buttons["Reset"].tap()
        XCTAssertTrue(app.staticTexts["Descarga · 65%"].waitForExistence(timeout: 3))
    }
}

import XCTest

final class ParityTests: XCTestCase {
    let app = XCUIApplication(bundleIdentifier: "dev.neural.parity")
    func element(_ label: String) -> XCUIElement {
        app.descendants(matching: .any).matching(NSPredicate(format: "label == %@",label)).firstMatch
    }
    func check(_ label: String) {
        let subject = element(label)
        XCTAssertTrue(subject.exists || subject.waitForExistence(timeout: 4), "Missing " + label)
    }
    func tap(_ label: String,_ result: String) {
        let target = label == "Avisos" ? app.switches[label].firstMatch : element(label)
        XCTAssertTrue(target.exists || target.waitForExistence(timeout: 4), "Target " + label)
        target.tap()
        check(result)
    }
    func capture(_ name: String) {
        Thread.sleep(forTimeInterval: 0.3)
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = name
        shot.lifetime = .keepAlways
        add(shot)
    }
    func testParity() {
        continueAfterFailure = false
        app.launch()
        XCTAssertTrue(app.staticTexts["Nuevo"].waitForExistence(timeout: 15))
        let actions: [[(String,String)]] = [
            [], [("Crear","create")], [],
            [("Guardar","save"),("Añadir","add"),("Angular","chiptrue"),("Remove Angular","removed")],
            [("Acepto","boxtrue"),("Avisos","switchtrue"),("Alpha","radioa"),("3 / 5","rate3"),("Clear rating","rate0")],
            [("Copiar","buttona"),("Alpha","toggle1"),("Gamma","toggle2"),("Editar","toolb"),("Perfil","navb")],
            [("Show full path","Collapse path"),("Casa","crumba"),("Edit Nombre","detaila"),("Next page","page2")]
        ]
        for i in 0...6 {
            let page = String(i)
            check(page+"-ready")
            if i == 0 { check("Cargando"); check("Descarga · 65%") }
            if i == 2 { check("Ada Lovelace"); check("1 more people"); check("Inicio, Completed"); check("Agua · 1") }
            capture(page+"light")
            tap("Change","Reset")
            if i == 0 { check("Descarga · 100%") }
            if i == 1 { check("Obligatorio") }
            if i == 2 { check("2 more people") }
            capture(page+"dark")
            tap("Reset","Change")
            if i == 3 { XCTAssertFalse(element("Bloqueado").isEnabled) }
            if i == 5 { XCTAssertFalse(element("Cortar").isEnabled) }
            for (name,result) in actions[i] { tap(name,result == "Collapse path" ? result : page+"-"+result) }
            if !actions[i].isEmpty { capture(page+"active") }
            if i < 6 { tap("Next",String(i+1)+"-ready") }
        }
    }
}

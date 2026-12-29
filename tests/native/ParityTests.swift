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
    // Only run against the timing entry point. Keep system gestures out of the scripted steps.
    func testTiming() {
        continueAfterFailure = false
        app.launch()
        check("Acción")
        Thread.sleep(forTimeInterval: 8)
        let button = element("Acción")
        XCTAssertTrue(button.isEnabled)
        button.press(forDuration: 0.55)
        Thread.sleep(forTimeInterval: 0.4)
    }
    func themes(_ page: String) {
        check(page+"-ready")
        capture(page+"light")
        tap("Change","Reset")
        capture(page+"dark")
        tap("Reset","Change")
    }
    func enter(_ field: XCUIElement, _ value: String, _ result: String) {
        XCTAssertTrue(field.waitForExistence(timeout: 4))
        field.coordinate(withNormalizedOffset: CGVector(dx: 0.88,dy: 0.5)).tap()
        field.typeText(value)
        check(result)
    }
    func testFields() {
        continueAfterFailure = false
        app.launch()
        themes("10")
        tap("Mostrar","10-shown")
        capture("10shown")
        tap("Ocultar","10-hidden")
        enter(app.textFields["Alias"],"1234","10-aAda123")
        enter(app.textViews["Notas"],"12","10-n9")
        tap("Next","11-ready")
        themes("11")
        tap("Increase Total","11-v4")
        tap("Increase Total","11-v5")
        tap("Decrease Total","11-v4")
        tap("Nombre","11-edit")
        capture("11edit")
        tap("Anular","11-cancel")
        tap("Nombre","11-edit")
        enter(app.textFields["Nombre"],"2","11-edit")
        tap("Aplicar","11-sEva2")
        enter(app.textFields["Código"],"1234","11-m1234")
        XCTAssertEqual(app.textFields["Código"].value as? String,"12-34")
    }
    func testSearch(){
        continueAfterFailure = false
        app.launch()
        themes("12")
        XCTAssertFalse(element("Duplicado").exists)
        tap("Verde","12-listac")
        capture("12selected")
        enter(app.textFields["Ciudad"],"pa","Paris")
        XCTAssertFalse(element("Roma").exists)
        tap("Paris","12-cityp")
        tap("Next","13-ready")
        themes("13")
        tap("Azul","13-fa")
        capture("13selected")
        tap("Limpiar","13-f")
        enter(app.textFields["Comando"],"fac","13-qfac")
        XCTAssertFalse(element("Salir").exists)
        tap("Fácil","13-f")
    }
    func testControlMotion() {
        continueAfterFailure = false
        app.launch()
        check("17-ready")
        app.coordinate(withNormalizedOffset:CGVector(dx:0.11,dy:0.206)).tap()
        Thread.sleep(forTimeInterval: 1.0)
        tap("Next","18-ready")
        let start = app.coordinate(withNormalizedOffset:CGVector(dx:0.37,dy:0.208))
        start.press(forDuration:0.08,thenDragTo:app.coordinate(withNormalizedOffset:CGVector(dx:0.82,dy:0.208)))
        check("18-v100")
        Thread.sleep(forTimeInterval: 3.8)
        tap("Decrease Nivel","18-v90")
    }
    func testBenchmark() {
        continueAfterFailure = false
        app.launch()
        let marker = app.descendants(matching:.any).matching(NSPredicate(format:"label CONTAINS 'Bench' AND label ENDSWITH 'End'")).firstMatch
        XCTAssertTrue(marker.waitForExistence(timeout:90))
        print("MEASURE",marker.label)
    }
    func testControls() {
        continueAfterFailure = false
        app.launch()
        themes("17")
        app.coordinate(withNormalizedOffset:CGVector(dx:0.11,dy:0.206)).tap()
        XCTAssertTrue(app.keys["1"].firstMatch.waitForExistence(timeout:4))
        Thread.sleep(forTimeInterval: 0.65)
        for digit in ["1","2","3","4"] { app.keys[digit].firstMatch.tap() }
        check("17-otp1234")
        enter(app.textFields["Temas"].firstMatch,"Nuevo","17-otp1234")
        tap("Add","17-tags2")
        tap("Remove React","17-tags1")
        capture("17active")
        tap("Next","18-ready")
        themes("18")
        tap("Increase Nivel","18-v30")
        capture("18active")
        let start = app.coordinate(withNormalizedOffset:CGVector(dx:0.37,dy:0.208))
        start.press(forDuration:0.08,thenDragTo:app.coordinate(withNormalizedOffset:CGVector(dx:0.82,dy:0.208)))
        check("18-v100")
        tap("Decrease Nivel","18-v90")
    }
    func testSurfaceMotion() {
        continueAfterFailure = false
        app.launch()
        check("24-ready")
        Thread.sleep(forTimeInterval: 0.8)
        tap("Dialogo","Ficha")
        Thread.sleep(forTimeInterval: 0.65)
        tap("Close","24-action")
        Thread.sleep(forTimeInterval: 0.65)
    }
    func testOverlayMotion() {
        continueAfterFailure = false
        app.launch()
        check("22-ready")
        Thread.sleep(forTimeInterval: 0.8)
        tap("Opciones","Paris")
        Thread.sleep(forTimeInterval: 0.65)
        tap("Paris","22-xp")
        Thread.sleep(forTimeInterval: 0.65)
    }
    func testSortMotion() {
        continueAfterFailure = false
        app.launch()
        tap("Next","20-ready")
        tap("Next","21-ready")
        Thread.sleep(forTimeInterval: 0.8)
        tap("Reverse order","21-desc")
        Thread.sleep(forTimeInterval: 0.6)
        tap("Reverse order","21-asc")
        Thread.sleep(forTimeInterval: 0.6)
    }
    func testLists() {
        continueAfterFailure = false
        app.launch()
        themes("19")
        tap("Billete","Move to Fin")
        capture("19open")
        tap("Move to Fin","19-moveb")
        tap("Add Roma","19-pr")
        tap("Move up Roma","19-rp")
        capture("19active")
        tap("Remove Paris","19-r")
        tap("Next","20-ready")
        themes("20")
        tap("Dato 00","20-v0")
        tap("Refresh","20-refresh")
        tap("Roma","20-pr")
        capture("20active")
        let start = app.coordinate(withNormalizedOffset:CGVector(dx:0.5,dy:0.367))
        start.press(forDuration:0.08,thenDragTo:app.coordinate(withNormalizedOffset:CGVector(dx:0.5,dy:0.17)))
        XCTAssertFalse(element("Dato 00").isHittable)
        tap("Next","21-ready")
        dataRows()
    }
    func testRows(){
        continueAfterFailure = false
        app.launch()
        dataRows()
    }
    func dataRows(){
        themes("21")
        tap("Reverse order","21-desc")
        capture("21active")
        tap("Refresh","21-refresh")
        tap("Roma","21-r")
        enter(app.textFields["Search items"].firstMatch,"Par","21-qPar")
        check("Paris")
        XCTAssertFalse(element("Roma").exists)
    }
    func testOtp() {
        continueAfterFailure = false
        app.launch()
        check("17-ready")
        capture("17light")
        app.coordinate(withNormalizedOffset:CGVector(dx:0.11,dy:0.20)).tap()
        XCTAssertTrue(app.keys["1"].firstMatch.waitForExistence(timeout:4))
        for digit in ["1","2","3","4"] { app.keys[digit].firstMatch.tap() }
        check("17-otp1234")
    }
    func testReview() {
        continueAfterFailure = false
        app.launch()
        check("10-ready")
        tap("Change","Reset")
        tap("Reset","Change")
        let locked = app.textFields["Solo lectura"].firstMatch
        XCTAssertTrue(locked.waitForExistence(timeout:4))
        locked.coordinate(withNormalizedOffset:CGVector(dx:0.5,dy:0.5)).tap()
        XCTAssertFalse(app.keyboards.firstMatch.waitForExistence(timeout:0.8))
        XCTAssertEqual(locked.value as? String, "Fijo")
        capture("10readonly")
        tap("Next","15-ready")
        tap("Move later Ventas","15-ba")
        capture("15moved")
        tap("Next","17-ready")
        capture("17light")
        tap("Next","22-ready")
        checkOverlays()
        tap("Next","24-ready")
        tap("Confirmar","Confirm")
        capture("24confirm")
        tap("Cancel","24-no")
        tap("Next","25-ready")
        tap("Lateral","Destinos")
        capture("25side")
        tap("Roma","25-r")
        tap("Next","26-ready")
        tap("Quick actions","Paris")
        capture("26dial")
        tap("Roma","26-r")
        tap("Next","28-ready")
        app.buttons["Fecha"].firstMatch.tap()
        check("2024-02-29")
        capture("28sheet")
        tap("2024-02-29","28-d29")
    }
    func testOverlays() {
        continueAfterFailure = false
        app.launch()
        checkOverlays()
    }
    private func checkOverlays() {
        themes("22")
        tap("Opciones","Paris")
        capture("22menu")
        tap("Paris","22-xp")
        tap("Viaje","22-press")
        element("Viaje").press(forDuration:0.8)
        check("Roma")
        capture("22long")
        tap("Roma","22-yr")
        tap("Info","Contenido")
        capture("22info")
        tap("Close information","Next")
        tap("Next","23-ready")
        themes("23")
        app.buttons["Ciudad"].firstMatch.tap()
        check("Paris")
        capture("23open")
        enter(app.textFields["Search options"].firstMatch,"Par","Paris")
        XCTAssertFalse(element("Roma").exists)
        tap("Paris","23-xp")
        app.buttons["Archivo"].firstMatch.tap()
        tap("Carpeta Expand","Carta")
        Thread.sleep(forTimeInterval: 0.6)
        capture("23tree")
        tap("Carta","23-ya")
        app.buttons["Ruta"].firstMatch.tap()
        tap("Carpeta","Carta")
        tap("Back","Factura")
        tap("Carpeta","Carta")
        capture("23path")
        tap("Carta","23-za")
        capture("23active")
    }
    func testSurfaces() {
        continueAfterFailure = false
        app.launch()
        check("24-ready")
        tap("Dialogo","Ficha")
        capture("24modal")
        let field = app.textFields["Alias"].firstMatch
        field.tap()
        field.typeText("Z")
        XCTAssertEqual(field.value as? String,"AnaZ")
        tap("Close","24-action")
        tap("Confirmar","Confirm")
        capture("24confirm")
        tap("Cancel","24-no")
        tap("Change","Reset")
        tap("Confirmar","Confirm")
        capture("24dark")
        tap("Confirm","24-yes")
        tap("Next","25-ready")
        tap("Hoja","Detalles")
        capture("25sheet")
        let header = element("Detalles").coordinate(withNormalizedOffset:CGVector(dx:0.5,dy:0.5))
        header.press(forDuration:0.12,thenDragTo:header.withOffset(CGVector(dx:0,dy:160)))
        check("25-bye")
        tap("Lateral","Destinos")
        capture("25side")
        tap("Roma","25-r")
        tap("Change","Reset")
        tap("Hoja","Detalles")
        capture("25dark")
        tap("Close","25-bye")
        tap("Lateral","Destinos")
        capture("25full")
        tap("Close navigation","Next")
        tap("Next","26-ready")
        themes("26")
        tap("Quick actions","Paris")
        capture("26dial")
        tap("Roma","26-r")
        tap("Aviso","Undo")
        capture("26toast")
        tap("Undo","26-undo")
        tap("Change","Reset")
        tap("Aviso","Dismiss")
        capture("26notice")
        tap("Dismiss","Reset")
    }
    func testDateMotion() {
        continueAfterFailure = false
        app.launch()
        tap("Next","28-ready")
        Thread.sleep(forTimeInterval: 0.6)
        app.buttons["Fecha"].firstMatch.tap()
        check("2024-02-29")
        Thread.sleep(forTimeInterval: 0.65)
        tap("2024-02-29","28-d29")
        Thread.sleep(forTimeInterval: 0.65)
    }
    func testDates() {
        continueAfterFailure = false
        app.launch()
        themes("27")
        tap("Edit Cita","27-edita")
        tap("Delete Cita","27-deletea")
        tap("Add event","27-add29")
        tap("2024-02-28","27-d28")
        capture("27day")
        tap("February","Next year")
        capture("27month")
        tap("2024","Next 12 years")
        capture("27years")
        tap("2025","Next year")
        tap("March","2025-03-01")
        tap("Previous month","2025-02-01")
        tap("Next","28-ready")
        themes("28")
        app.buttons["Fecha"].firstMatch.tap()
        check("2024-02-29")
        capture("28sheet")
        tap("2024-02-29","28-d29")
        tap("Salida","28-s2")
        capture("28active")
        tap("Next week","28-w13")
        capture("28empty")
        tap("Previous week","28-w06")
        tap("Visita","28-s1")
    }
    func testMediaMotion() {
        continueAfterFailure = false
        app.launch()
        tap("Pause slideshow","Play slideshow")
        tap("Next image","29-i1")
        Thread.sleep(forTimeInterval: 0.6)
        app.buttons["Bosque"].firstMatch.tap()
        check("Zoom in")
        Thread.sleep(forTimeInterval: 0.6)
        tap("Zoom in","200%")
        Thread.sleep(forTimeInterval: 0.6)
        tap("Zoom out","100%")
        Thread.sleep(forTimeInterval: 0.6)
        tap("Close viewer","Next")
    }
    func testMedia() {
        continueAfterFailure = false
        app.launch()
        themes("29")
        tap("Pause slideshow","Play slideshow")
        let start = app.coordinate(withNormalizedOffset:CGVector(dx:0.76,dy:0.28))
        start.press(forDuration:0.08,thenDragTo:app.coordinate(withNormalizedOffset:CGVector(dx:0.24,dy:0.28)))
        check("29-i1")
        capture("29slide")
        app.buttons["Bosque"].firstMatch.tap()
        check("Zoom in")
        capture("29viewer")
        tap("Zoom in","200%")
        capture("29zoom")
        tap("Zoom out","100%")
        tap("Next image","3 / 3")
        capture("29next")
        tap("Close viewer","29-i2")
        tap("Error local","Image could not be loaded")
        capture("29failure")
        tap("Close viewer","29-closed")
        tap("Next","30-ready")
        themes("30")
        app.buttons["Rio"].firstMatch.tap()
        check("Zoom in")
        capture("30view")
        tap("Close viewer","30-i2")
        tap("Next","31-ready")
        themes("31")
        tap("Upload local.png","31-ok")
        capture("31complete")
        tap("Remove local.png","31-f0")
        capture("31empty")
        app.buttons["Choose files"].firstMatch.tap()
        let cancel = app.buttons.matching(NSPredicate(format:"label IN %@",["Cancel","Cancelar","Close","Cerrar"])).firstMatch
        XCTAssertTrue(cancel.waitForExistence(timeout:15))
        cancel.tap()
        check("31-f0")
        let ready = XCTNSPredicateExpectation(predicate:NSPredicate { object, _ in
            guard let button = object as? XCUIElement else { return false }
            return button.isEnabled && button.isHittable
        },object:app.buttons["Choose files"].firstMatch)
        wait(for:[ready],timeout:6)
    }
    func testData() {
        continueAfterFailure = false
        app.launch()
        themes("14")
        check("Primero")
        tap("Martes","14-ttwo")
        check("Segundo")
        XCTAssertFalse(element("Primero").exists)
        let from = app.coordinate(withNormalizedOffset: CGVector(dx: 0.83,dy: 0.175))
        let to = app.coordinate(withNormalizedOffset: CGVector(dx: 0.18,dy: 0.175))
        from.press(forDuration: 0.08, thenDragTo: to)
        tap("Domingo","14-tlast")
        check("Final")
        tap("Avanzar","14-step1")
        capture("14active")
        tap("Terminar","14-done")
        tap("Volver","14-step0")
        tap("Next","15-ready")
        themes("15")
        tap("Move later Ventas","15-ba")
        tap("Edad","15-asc")
        tap("Cliente Luis, Edad 8","15-rowb")
        capture("15active")
        tap("Next","16-ready")
        themes("16")
        tap("Carpeta Expand","16-open1")
        check("Carta")
        tap("Carta","16-sela")
        capture("16active")
        tap("Carpeta Expand","16-open0")
        XCTAssertFalse(element("Carta").exists)
        tap("Alerta · Pendiente","16-n")
        check("Alerta")
        tap("Leer todo","16-read2")
        capture("16read")
    }
    func testCollapse() {
        continueAfterFailure = false
        app.launch()
        tap("Motion","7-ready")
        check("Una opción disponible")
        XCTAssertFalse(element("Bloqueada").isEnabled)
        capture("7light")
        tap("Segunda opción","7-b")
        check("Otra opción disponible")
        capture("7single")
        XCTAssertFalse(element("Una opción disponible").exists)
        tap("Change","Reset")
        tap("Primera opción","7-ba")
        check("Otra opción disponible")
        check("Una opción disponible")
        capture("7dark")
        tap("Segunda opción","7-a")
        XCTAssertFalse(element("Otra opción disponible").exists)
        tap("Next","8-ready")
        check("Contenido del panel")
        check("Pie del panel")
        capture("8light")
        for mode in ["light","dark"] {
            if mode == "dark" {
                tap("Change","Reset")
                capture("8dark")
            }
            tap("Editor","Editing")
            tap("Detalles del panel","8-shut")
            check("Idle")
            capture("8closed"+mode)
            XCTAssertFalse(element("Editor").exists)
            XCTAssertFalse(element("Pie del panel").exists)
            check("Siempre visible")
            tap("Detalles del panel","8-open")
            check("Pie del panel")
        }
        tap("Next","9-ready")
        check("Operación completada")
        check("Contenido extra")
        capture("9light")
        tap("Change","Reset")
        capture("9dark")
        tap("Reset","Change")
        tap("Cerrar aviso","9-closed")
        capture("9closed")
        XCTAssertFalse(element("Operación completada").exists)
        check("Información")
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

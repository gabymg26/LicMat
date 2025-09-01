package com.licmat.Controller;


import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;


/**
 * Controlador para las acciones del estudiante en el sistema.
 */
@Controller
@RequestMapping("/student")
public class EstudianteController {

    @GetMapping("/panelPrincipal")
    public String verUnidades(Model model) {
        return "panel";
    }

    @GetMapping("/ruta-leccion1")
    public String verLeccion1(Model model) {
        return "leccion1";
    }

}

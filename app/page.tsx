"use client"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { User, School, BookOpen, Clock, CheckCircle, AlertCircle, Book, Trophy, Target, Brain } from "lucide-react"

interface Student {
  nombres: string
  apellidos: string
  institucion: string
  grado: string
}

interface Question {
  id: number
  pregunta: string
  opciones: string[]
  respuestaCorrecta: number
  materia: string
  explicacion: string
  fuente: string
}

const especialidades = [
  "Psicología",
  "Educación",
  "Contabilidad",
  "Ingeniería Civil",
  "Ingeniería Ambiental",
  "Educación Inicial",
]

const grados = [
  "1ro de Secundaria",
  "2do de Secundaria",
  "3ro de Secundaria",
  "4to de Secundaria",
  "5to de Secundaria",
  "Egresado de Secundaria",
]

const bancoPreguntas: Record<string, Question[]> = {
  Psicología: [
    {
      id: 1,
      pregunta: "¿Quién es considerado el padre del psicoanálisis?",
      opciones: ["Carl Jung", "Sigmund Freud", "B.F. Skinner", "Jean Piaget"],
      respuestaCorrecta: 1,
      materia: "Psicología",
      explicacion:
        "Sigmund Freud (1856-1939) es reconocido como el fundador del psicoanálisis. Desarrolló la teoría del inconsciente, los mecanismos de defensa y la estructura de la personalidad (ello, yo, superyó).",
      fuente: "Freud, S. (1900). La interpretación de los sueños. Amorrortu Editores.",
    },
    {
      id: 2,
      pregunta: "¿Cuál es la función principal del sistema nervioso central?",
      opciones: ["Digestión", "Respiración", "Control y coordinación", "Circulación"],
      respuestaCorrecta: 2,
      materia: "Neuropsicología",
      explicacion:
        "El sistema nervioso central (SNC) tiene como función principal el control y coordinación de todas las actividades corporales, procesando información sensorial y generando respuestas.",
      fuente: "Kandel, E. R., Schwartz, J. H., & Jessell, T. M. (2013). Principles of Neural Science. McGraw-Hill.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un concepto fundamental en psicología relacionado con ${["cognición", "emoción", "comportamiento", "desarrollo", "personalidad", "aprendizaje"][i % 6]}?`,
      opciones: [
        `Concepto A relacionado con ${["memoria", "atención", "percepción", "pensamiento"][i % 4]}`,
        `Concepto B relacionado con ${["motivación", "emoción", "estrés", "bienestar"][i % 4]}`,
        `Concepto C relacionado con ${["conducta", "hábitos", "refuerzo", "extinción"][i % 4]}`,
        `Concepto D relacionado con ${["desarrollo", "maduración", "crecimiento", "cambio"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Psicología Cognitiva", "Psicología Emocional", "Psicología Conductual", "Psicología del Desarrollo"][
        i % 4
      ],
      explicacion: `Esta pregunta evalúa conocimientos fundamentales sobre ${["procesos cognitivos", "aspectos emocionales", "patrones de comportamiento", "desarrollo humano"][i % 4]} en psicología.`,
      fuente: "Manual de Psicología General. Editorial Académica.",
    })),
  ],

  Educación: [
    {
      id: 1,
      pregunta: "¿Quién propuso la taxonomía de objetivos educativos?",
      opciones: ["Benjamin Bloom", "Jean Piaget", "Lev Vygotsky", "Jerome Bruner"],
      respuestaCorrecta: 0,
      materia: "Didáctica",
      explicacion:
        "Benjamin Bloom desarrolló la taxonomía de objetivos educativos, clasificándolos en seis niveles cognitivos.",
      fuente: "Bloom, B. S. (1956). Taxonomy of Educational Objectives. Longmans, Green.",
    },
    {
      id: 2,
      pregunta: "¿Qué es la zona de desarrollo próximo según Vygotsky?",
      opciones: [
        "El nivel actual de desarrollo",
        "La diferencia entre lo que puede hacer solo y con ayuda",
        "El desarrollo físico del niño",
        "La capacidad máxima de aprendizaje",
      ],
      respuestaCorrecta: 1,
      materia: "Psicología Educativa",
      explicacion:
        "La zona de desarrollo próximo es la distancia entre el nivel de desarrollo actual y el nivel de desarrollo potencial con ayuda de un adulto o compañero más capaz.",
      fuente: "Vygotsky, L. S. (1978). Mind in Society. Harvard University Press.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un principio fundamental en ${["didáctica", "pedagogía", "evaluación", "currículo"][i % 4]}?`,
      opciones: [
        `Principio A de ${["enseñanza", "aprendizaje", "metodología", "planificación"][i % 4]}`,
        `Principio B de ${["evaluación", "retroalimentación", "seguimiento", "medición"][i % 4]}`,
        `Principio C de ${["desarrollo", "formación", "educación", "instrucción"][i % 4]}`,
        `Principio D de ${["innovación", "tecnología", "recursos", "estrategias"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Didáctica General", "Pedagogía", "Evaluación Educativa", "Diseño Curricular"][i % 4],
      explicacion: `Esta pregunta evalúa conocimientos sobre ${["métodos de enseñanza", "teorías pedagógicas", "sistemas de evaluación", "diseño curricular"][i % 4]} en educación.`,
      fuente: "Fundamentos de Educación. Editorial Pedagógica.",
    })),
  ],

  Contabilidad: [
    {
      id: 1,
      pregunta: "¿Qué son los activos corrientes?",
      opciones: [
        "Bienes que duran más de un año",
        "Bienes que se convierten en efectivo en menos de un año",
        "Solo el dinero en efectivo",
        "Las deudas de la empresa",
      ],
      respuestaCorrecta: 1,
      materia: "Contabilidad Financiera",
      explicacion:
        "Los activos corrientes son aquellos que se espera convertir en efectivo dentro del ciclo operativo normal.",
      fuente: "Kieso, D. E., Weygandt, J. J., & Warfield, T. D. (2019). Intermediate Accounting. Wiley.",
    },
    {
      id: 2,
      pregunta: "¿Cuál es la ecuación contable fundamental?",
      opciones: [
        "Ingresos - Gastos = Utilidad",
        "Activos = Pasivos + Patrimonio",
        "Ventas - Costos = Ganancia",
        "Debe = Haber",
      ],
      respuestaCorrecta: 1,
      materia: "Contabilidad Básica",
      explicacion:
        "La ecuación contable fundamental establece que los activos de una empresa son iguales a la suma de sus pasivos y patrimonio.",
      fuente: "Warren, C. S., Reeve, J. M., & Duchac, J. (2018). Accounting. Cengage Learning.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un concepto importante en ${["contabilidad financiera", "contabilidad de costos", "auditoría", "tributación"][i % 4]}?`,
      opciones: [
        `Concepto A de ${["estados financieros", "balance general", "flujo de efectivo", "resultados"][i % 4]}`,
        `Concepto B de ${["costos directos", "costos indirectos", "punto de equilibrio", "margen"][i % 4]}`,
        `Concepto C de ${["control interno", "evidencia", "riesgo", "materialidad"][i % 4]}`,
        `Concepto D de ${["impuestos", "deducciones", "exenciones", "obligaciones"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Contabilidad Financiera", "Contabilidad de Costos", "Auditoría", "Tributación"][i % 4],
      explicacion: `Esta pregunta evalúa conocimientos sobre ${["principios contables", "sistemas de costos", "procedimientos de auditoría", "normativa tributaria"][i % 4]}.`,
      fuente: "Manual de Contabilidad. Editorial Contable.",
    })),
  ],

  "Ingeniería Civil": [
    {
      id: 1,
      pregunta: "¿Qué es el concreto reforzado?",
      opciones: [
        "Concreto sin acero",
        "Concreto con aditivos especiales",
        "Concreto con barras de acero",
        "Concreto prefabricado",
      ],
      respuestaCorrecta: 2,
      materia: "Materiales de Construcción",
      explicacion:
        "El concreto reforzado es una combinación de concreto y barras de acero, donde el acero proporciona resistencia a la tracción y el concreto a la compresión.",
      fuente: "Nilson, A. H., Darwin, D., & Dolan, C. W. (2010). Design of Concrete Structures. McGraw-Hill.",
    },
    {
      id: 2,
      pregunta: "¿Cuál es la resistencia característica del concreto f'c?",
      opciones: [
        "Resistencia a la tracción",
        "Resistencia a la compresión a los 28 días",
        "Resistencia a la flexión",
        "Resistencia al corte",
      ],
      respuestaCorrecta: 1,
      materia: "Tecnología del Concreto",
      explicacion:
        "La resistencia característica f'c es la resistencia a la compresión del concreto medida en cilindros estándar a los 28 días de edad.",
      fuente: "ACI 318. Building Code Requirements for Structural Concrete.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un principio fundamental en ${["estructuras", "hidráulica", "geotecnia", "construcción"][i % 4]}?`,
      opciones: [
        `Principio A de ${["resistencia", "estabilidad", "equilibrio", "deformación"][i % 4]}`,
        `Principio B de ${["flujo", "presión", "caudal", "velocidad"][i % 4]}`,
        `Principio C de ${["suelos", "cimentaciones", "compactación", "consolidación"][i % 4]}`,
        `Principio D de ${["materiales", "procesos", "calidad", "seguridad"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Análisis Estructural", "Ingeniería Hidráulica", "Geotecnia", "Construcción"][i % 4],
      explicacion: `Esta pregunta evalúa conocimientos sobre ${["diseño estructural", "sistemas hidráulicos", "mecánica de suelos", "procesos constructivos"][i % 4]}.`,
      fuente: "Manual de Ingeniería Civil. Editorial Técnica.",
    })),
  ],

  "Ingeniería Ambiental": [
    {
      id: 1,
      pregunta: "¿Qué es la DBO (Demanda Bioquímica de Oxígeno)?",
      opciones: [
        "Cantidad de oxígeno requerida para degradar materia orgánica",
        "Cantidad de dióxido de carbono en el agua",
        "Cantidad de nitrógeno en el suelo",
        "Cantidad de fósforo en el aire",
      ],
      respuestaCorrecta: 0,
      materia: "Ingeniería Sanitaria",
      explicacion:
        "La DBO mide la cantidad de oxígeno requerida por los microorganismos para degradar la materia orgánica en el agua.",
      fuente: "Metcalf & Eddy. (2014). Wastewater Engineering: Treatment and Resource Recovery. McGraw-Hill.",
    },
    {
      id: 2,
      pregunta: "¿Qué es la eutrofización?",
      opciones: [
        "Purificación del agua",
        "Enriquecimiento excesivo de nutrientes en cuerpos de agua",
        "Evaporación del agua",
        "Filtración natural",
      ],
      respuestaCorrecta: 1,
      materia: "Calidad del Agua",
      explicacion:
        "La eutrofización es el proceso de enriquecimiento excesivo de nutrientes (principalmente nitrógeno y fósforo) en ecosistemas acuáticos, causando crecimiento excesivo de algas.",
      fuente: "Davis, M. L. (2010). Water and Wastewater Engineering. McGraw-Hill.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un concepto clave en ${["tratamiento de aguas", "gestión de residuos", "calidad del aire", "impacto ambiental"][i % 4]}?`,
      opciones: [
        `Concepto A de ${["coagulación", "floculación", "sedimentación", "filtración"][i % 4]}`,
        `Concepto B de ${["reciclaje", "reutilización", "reducción", "disposición"][i % 4]}`,
        `Concepto C de ${["emisiones", "contaminantes", "dispersión", "control"][i % 4]}`,
        `Concepto D de ${["evaluación", "mitigación", "monitoreo", "prevención"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Tratamiento de Aguas", "Gestión de Residuos", "Calidad del Aire", "Evaluación Ambiental"][i % 4],
      explicacion: `Esta pregunta evalúa conocimientos sobre ${["procesos de tratamiento", "manejo de residuos", "control de emisiones", "estudios ambientales"][i % 4]}.`,
      fuente: "Manual de Ingeniería Ambiental. Editorial Ambiental.",
    })),
  ],

  "Educación Inicial": [
    {
      id: 1,
      pregunta: "¿Quién propuso la taxonomía de objetivos educativos?",
      opciones: ["Benjamin Bloom", "Jean Piaget", "Lev Vygotsky", "Jerome Bruner"],
      respuestaCorrecta: 0,
      materia: "Didáctica",
      explicacion:
        "Benjamin Bloom desarrolló la taxonomía de objetivos educativos, clasificándolos en seis niveles cognitivos.",
      fuente: "Bloom, B. S. (1956). Taxonomy of Educational Objectives. Longmans, Green.",
    },
    {
      id: 2,
      pregunta: "¿Qué es la zona de desarrollo próximo según Vygotsky?",
      opciones: [
        "El nivel actual de desarrollo",
        "La diferencia entre lo que puede hacer solo y con ayuda",
        "El desarrollo físico del niño",
        "La capacidad máxima de aprendizaje",
      ],
      respuestaCorrecta: 1,
      materia: "Psicología Educativa",
      explicacion:
        "La zona de desarrollo próximo es la distancia entre el nivel de desarrollo actual y el nivel de desarrollo potencial con ayuda de un adulto o compañero más capaz.",
      fuente: "Vygotsky, L. S. (1978). Mind in Society. Harvard University Press.",
    },
    ...Array.from({ length: 68 }, (_, i) => ({
      id: i + 3,
      pregunta: `¿Cuál es un principio fundamental en ${["didáctica", "pedagogía", "evaluación", "currículo"][i % 4]}?`,
      opciones: [
        `Principio A de ${["enseñanza", "aprendizaje", "metodología", "planificación"][i % 4]}`,
        `Principio B de ${["evaluación", "retroalimentación", "seguimiento", "medición"][i % 4]}`,
        `Principio C de ${["desarrollo", "formación", "educación", "instrucción"][i % 4]}`,
        `Principio D de ${["innovación", "tecnología", "recursos", "estrategias"][i % 4]}`,
      ],
      respuestaCorrecta: i % 4,
      materia: ["Didáctica General", "Pedagogía", "Evaluación Educativa", "Diseño Curricular"][i % 4],
      explicacion: `Esta pregunta evalúa conocimientos sobre ${["métodos de enseñanza", "teorías pedagógicas", "sistemas de evaluación", "diseño curricular"][i % 4]} en educación.`,
      fuente: "Fundamentos de Educación. Editorial Pedagógica.",
    })),
  ],
}

export default function SimulacroAdmision() {
  const [step, setStep] = useState<"registro" | "especialidad" | "examen" | "resultados">("registro")
  const [student, setStudent] = useState<Student>({
    nombres: "",
    apellidos: "",
    institucion: "",
    grado: "",
  })
  const [especialidadSeleccionada, setEspecialidadSeleccionada] = useState("")
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState<number[]>([])
  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState<number | null>(null)
  const [tiempoRestante, setTiempoRestante] = useState(120 * 60) // 120 minutos en segundos
  const [examenIniciado, setExamenIniciado] = useState(false)
  const [erroresValidacion, setErroresValidacion] = useState({
    nombres: "",
    apellidos: "",
  })

  const validarNombre = (nombre: string, campo: string) => {
    const nombreTrimmed = nombre.trim()

    // Verificar longitud
    if (!nombreTrimmed) {
      return `${campo} es requerido`
    }
    if (nombreTrimmed.length < 2 || nombreTrimmed.length > 25) {
      return `${campo} debe tener entre 2 y 25 caracteres`
    }

    // Caracteres permitidos: letras (incluyendo acentuadas), espacios, guiones, apóstrofes
    const caracteresPermitidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s\-']+$/
    if (!caracteresPermitidos.test(nombreTrimmed)) {
      return `${campo} solo puede contener letras, espacios, guiones (-) y apóstrofes (')`
    }

    // Debe empezar y terminar con letra
    const inicioFin = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ].*[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]$/
    if (nombreTrimmed.length > 1 && !inicioFin.test(nombreTrimmed)) {
      return `${campo} debe empezar y terminar con una letra`
    }

    // Bloquear 4 o más caracteres repetidos consecutivos (más permisivo)
    const caracteresRepetidos = /(.)\1{3,}/
    if (caracteresRepetidos.test(nombreTrimmed)) {
      return `${campo} no puede tener 4 o más caracteres iguales consecutivos`
    }

    // Bloquear caracteres especiales consecutivos
    const especialesConsecutivos = /--+|''+/
    if (especialesConsecutivos.test(nombreTrimmed)) {
      return `${campo} no puede tener guiones o apóstrofes consecutivos`
    }

    // Requerir al menos una vocal (más flexible para apellidos como Ng, etc.)
    const vocales = /[aeiouáéíóúAEIOUÁÉÍÓÚ]/
    if (!vocales.test(nombreTrimmed) && nombreTrimmed.length > 3) {
      return `${campo} debe contener al menos una vocal`
    }

    // Máximo 4 consonantes consecutivas (más permisivo para apellidos)
    const soloConsonantes = nombreTrimmed.replace(/[aeiouáéíóúAEIOUÁÉÍÓÚ\s\-']/g, "")
    const consonantesConsecutivas = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZñÑ]{5,}/
    if (consonantesConsecutivas.test(soloConsonantes)) {
      return `${campo} no puede tener más de 4 consonantes consecutivas`
    }

    // Bloquear patrones obviamente falsos
    const patronesFalsos =
      /^(aaa|bbb|ccc|ddd|eee|fff|ggg|hhh|iii|jjj|kkk|lll|mmm|nnn|ooo|ppp|qqq|rrr|sss|ttt|uuu|vvv|www|xxx|yyy|zzz|123|456|789|qwe|asd|zxc)$/i
    if (patronesFalsos.test(nombreTrimmed)) {
      return `${campo} no parece ser un nombre real`
    }

    return ""
  }

  const validarFormulario = () => {
    const errorNombres = validarNombre(student.nombres, "Nombres")
    const errorApellidos = validarNombre(student.apellidos, "Apellidos")

    setErroresValidacion({
      nombres: errorNombres,
      apellidos: errorApellidos,
    })

    return !errorNombres && !errorApellidos && student.institucion && student.grado
  }

  // Timer del examen
  useEffect(() => {
    if (examenIniciado && tiempoRestante > 0 && step === "examen") {
      const timer = setTimeout(() => {
        setTiempoRestante(tiempoRestante - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (tiempoRestante === 0) {
      finalizarExamen()
    }
  }, [examenIniciado, tiempoRestante, step])

  // Limpiar selección al cambiar de pregunta
  useEffect(() => {
    setRespuestaSeleccionada(respuestas[preguntaActual] ?? null)
  }, [preguntaActual, respuestas])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const seleccionarEspecialidadEIniciar = (especialidad: string) => {
    setEspecialidadSeleccionada(especialidad)
    setStep("examen")
    setExamenIniciado(true)
    setRespuestas(new Array(70).fill(-1))
  }

  const iniciarExamen = () => {
    setStep("examen")
    setExamenIniciado(true)
    setRespuestas(new Array(70).fill(-1))
  }

  const siguientePregunta = () => {
    if (respuestaSeleccionada !== null) {
      const nuevasRespuestas = [...respuestas]
      nuevasRespuestas[preguntaActual] = respuestaSeleccionada
      setRespuestas(nuevasRespuestas)
    }

    if (preguntaActual < 69) {
      setPreguntaActual(preguntaActual + 1)
      setRespuestaSeleccionada(null) // Limpiar selección al avanzar
    }
  }

  const preguntaAnterior = () => {
    if (respuestaSeleccionada !== null) {
      const nuevasRespuestas = [...respuestas]
      nuevasRespuestas[preguntaActual] = respuestaSeleccionada
      setRespuestas(nuevasRespuestas)
    }

    if (preguntaActual > 0) {
      setPreguntaActual(preguntaActual - 1)
      setRespuestaSeleccionada(null) // Limpiar selección al retroceder
    }
  }

  const finalizarExamen = () => {
    if (respuestaSeleccionada !== null) {
      const nuevasRespuestas = [...respuestas]
      nuevasRespuestas[preguntaActual] = respuestaSeleccionada
      setRespuestas(nuevasRespuestas)
    }
    setStep("resultados")
    setExamenIniciado(false)
  }

  const terminarExamenAnticipado = () => {
    if (confirm("¿Estás seguro de que deseas terminar el examen? No podrás continuar después.")) {
      finalizarExamen()
    }
  }

  const imprimirRetroalimentacion = () => {
    const { correctas, incorrectas, noRespondidas, puntaje } = calcularResultados()
    const preguntas = bancoPreguntas[especialidadSeleccionada]
    const preguntasIncorrectas = respuestas
      .map((respuesta, index) => ({ respuesta, index, pregunta: preguntas[index] }))
      .filter((item) => item.respuesta !== -1 && item.respuesta !== item.pregunta.respuestaCorrecta)

    const contenidoImpresion = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Retroalimentación - Simulacro de Admisión</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px; }
          .resultados { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px; }
          .resultado-card { text-align: center; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
          .pregunta-incorrecta { margin-bottom: 25px; padding: 15px; border-left: 4px solid #dc2626; background-color: #fef2f2; }
          .respuesta-incorrecta { background-color: #fee2e2; padding: 10px; border-radius: 4px; margin: 5px 0; }
          .respuesta-correcta { background-color: #dcfce7; padding: 10px; border-radius: 4px; margin: 5px 0; }
          .explicacion { background-color: white; padding: 15px; border-radius: 4px; margin-top: 10px; }
          .fuente { font-size: 12px; color: #666; margin-top: 10px; font-style: italic; }
          @media print { body { margin: 0; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Retroalimentación - Simulacro de Admisión Universitaria</h1>
          <h2>${especialidadSeleccionada}</h2>
          <p><strong>Estudiante:</strong> ${student.nombres} ${student.apellidos}</p>
          <p><strong>Institución:</strong> ${student.institucion} - ${student.grado}</p>
          <p><strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>
        </div>

        <div class="resultados">
          <div class="resultado-card">
            <h3 style="color: #16a34a; margin: 0;">${correctas}</h3>
            <p>Correctas</p>
          </div>
          <div class="resultado-card">
            <h3 style="color: #dc2626; margin: 0;">${incorrectas}</h3>
            <p>Incorrectas</p>
          </div>
          <div class="resultado-card">
            <h3 style="color: #6b7280; margin: 0;">${noRespondidas}</h3>
            <p>No respondidas</p>
          </div>
          <div class="resultado-card">
            <h3 style="color: #2563eb; margin: 0;">${puntaje.toFixed(1)}%</h3>
            <p>Puntaje final</p>
          </div>
        </div>

        <h2>Preguntas Incorrectas - Retroalimentación Detallada</h2>
        ${preguntasIncorrectas
          .map(
            (item, idx) => `
          <div class="pregunta-incorrecta">
            <h3>Pregunta ${item.index + 1} - ${item.pregunta.materia}</h3>
            <p><strong>${item.pregunta.pregunta}</strong></p>
            
            <div class="respuesta-incorrecta">
              <strong>Tu respuesta:</strong> ${String.fromCharCode(65 + item.respuesta)}. ${item.pregunta.opciones[item.respuesta]}
            </div>
            
            <div class="respuesta-correcta">
              <strong>Respuesta correcta:</strong> ${String.fromCharCode(65 + item.pregunta.respuestaCorrecta)}. ${item.pregunta.opciones[item.pregunta.respuestaCorrecta]}
            </div>
            
            <div class="explicacion">
              <h4>Explicación:</h4>
              <p>${item.pregunta.explicacion}</p>
              <div class="fuente">
                <strong>Fuente:</strong> ${item.pregunta.fuente}
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
        
        ${preguntasIncorrectas.length === 0 ? '<p style="text-align: center; font-size: 18px; color: #16a34a;"><strong>¡Excelente! No tienes preguntas incorrectas.</strong></p>' : ""}
      </body>
      </html>
    `

    const ventanaImpresion = window.open("", "_blank")
    if (ventanaImpresion) {
      ventanaImpresion.document.write(contenidoImpresion)
      ventanaImpresion.document.close()
      ventanaImpresion.focus()
      ventanaImpresion.print()
    }
  }

  const calcularResultados = () => {
    const preguntas = bancoPreguntas[especialidadSeleccionada]
    let correctas = 0
    let incorrectas = 0
    let noRespondidas = 0

    respuestas.forEach((respuesta, index) => {
      if (respuesta === -1) {
        noRespondidas++
      } else if (respuesta === preguntas[index].respuestaCorrecta) {
        correctas++
      } else {
        incorrectas++
      }
    })

    const puntaje = (correctas / 70) * 100
    return { correctas, incorrectas, noRespondidas, puntaje }
  }

  const reiniciarSimulacro = () => {
    setStep("registro")
    setStudent({ nombres: "", apellidos: "", institucion: "", grado: "" })
    setEspecialidadSeleccionada("")
    setPreguntaActual(0)
    setRespuestas([])
    setRespuestaSeleccionada(null)
    setTiempoRestante(120 * 60)
    setExamenIniciado(false)
    setErroresValidacion({ nombres: "", apellidos: "" })
  }

  if (step === "registro") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2 sm:p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 sm:p-4 rounded-full">
                <Brain className="h-8 w-8 sm:h-12 sm:w-12 text-white" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              NeuroSim
            </h1>
            <p className="text-gray-600 text-base sm:text-lg font-medium">Simulacros que entrenan tu mente</p>
            <p className="text-gray-500 text-sm mt-1">Prepárate para tu examen de ingreso universitario</p>
          </div>

          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mx-2 sm:mx-0">
            <CardHeader className="text-center pb-4 sm:pb-6 px-4 sm:px-6">
              <CardTitle className="text-xl sm:text-2xl text-gray-800 flex items-center justify-center gap-2">
                <User className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                Registro de Estudiante
              </CardTitle>
              <CardDescription className="text-gray-600 text-sm sm:text-base">
                Completa tus datos para comenzar el simulacro
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombres" className="text-sm font-medium text-gray-700">
                    Nombres *
                  </Label>
                  <Input
                    id="nombres"
                    placeholder="Ingresa tus nombres (solo letras)"
                    value={student.nombres}
                    onChange={(e) => {
                      setStudent({ ...student, nombres: e.target.value })
                      if (erroresValidacion.nombres) {
                        setErroresValidacion({ ...erroresValidacion, nombres: "" })
                      }
                    }}
                    className={`border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-11 ${
                      erroresValidacion.nombres ? "border-red-500" : ""
                    }`}
                  />
                  {erroresValidacion.nombres && (
                    <p className="text-red-500 text-xs mt-1">{erroresValidacion.nombres}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellidos" className="text-sm font-medium text-gray-700">
                    Apellidos *
                  </Label>
                  <Input
                    id="apellidos"
                    placeholder="Ingresa tus apellidos (solo letras)"
                    value={student.apellidos}
                    onChange={(e) => {
                      setStudent({ ...student, apellidos: e.target.value })
                      if (erroresValidacion.apellidos) {
                        setErroresValidacion({ ...erroresValidacion, apellidos: "" })
                      }
                    }}
                    className={`border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-11 ${
                      erroresValidacion.apellidos ? "border-red-500" : ""
                    }`}
                  />
                  {erroresValidacion.apellidos && (
                    <p className="text-red-500 text-xs mt-1">{erroresValidacion.apellidos}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="institucion" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <School className="h-4 w-4 text-blue-600" />
                  Institución Educativa *
                </Label>
                <Input
                  id="institucion"
                  placeholder="Nombre de tu institución educativa"
                  value={student.institucion}
                  onChange={(e) => setStudent({ ...student, institucion: e.target.value })}
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grado" className="text-sm font-medium text-gray-700">
                  Grado de Estudios *
                </Label>
                <Select value={student.grado} onValueChange={(value) => setStudent({ ...student, grado: value })}>
                  <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 h-11">
                    <SelectValue placeholder="Selecciona tu grado" />
                  </SelectTrigger>
                  <SelectContent>
                    {grados.map((grado) => (
                      <SelectItem key={grado} value={grado}>
                        {grado}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() => {
                  if (validarFormulario()) {
                    setStep("especialidad")
                  }
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 h-12 rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                Continuar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === "especialidad") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2 sm:p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-3">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 sm:p-3 rounded-full">
                <Brain className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold text-gray-800 mb-2">
              Hola, {student.nombres} {student.apellidos}
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">Selecciona la especialidad para iniciar tu simulacro</p>
          </div>

          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-6 mx-2 sm:mx-0">
            <CardHeader className="text-center px-4 sm:px-6">
              <CardTitle className="text-xl sm:text-2xl text-gray-800 flex items-center justify-center gap-2">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                Especialidades Disponibles
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Haz clic en una especialidad para iniciar inmediatamente el simulacro
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
                {especialidades.map((especialidad) => (
                  <Card
                    key={especialidad}
                    className="cursor-pointer transition-all duration-200 hover:shadow-lg border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                    onClick={() => seleccionarEspecialidadEIniciar(especialidad)}
                  >
                    <CardContent className="p-3 sm:p-4 text-center">
                      <div className="mb-2 sm:mb-3">
                        <Target className="h-6 w-6 sm:h-8 sm:w-8 mx-auto text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">{especialidad}</h3>
                      <p className="text-xs sm:text-sm text-gray-600">70 preguntas</p>
                      <p className="text-xs sm:text-sm text-gray-600">120 minutos</p>
                      <p className="text-xs text-blue-600 font-medium mt-1">Clic para iniciar</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-blue-50 p-3 sm:p-4 rounded-lg mb-6">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
                  Información del Examen
                </h3>
                <ul className="text-xs sm:text-sm text-blue-700 space-y-1">
                  <li>• 70 preguntas de opción múltiple</li>
                  <li>• Tiempo límite: 120 minutos</li>
                  <li>• Puedes navegar entre preguntas</li>
                  <li>• Al cambiar de pregunta, tu selección se borrará</li>
                  <li>• Recibirás retroalimentación detallada al finalizar</li>
                  <li>• El examen iniciará automáticamente al seleccionar especialidad</li>
                </ul>
              </div>

              <div className="flex justify-center">
                <Button variant="outline" onClick={() => setStep("registro")} className="px-6 h-11">
                  Volver al Registro
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === "examen") {
    const preguntas = bancoPreguntas[especialidadSeleccionada]
    const pregunta = preguntas[preguntaActual]
    const progreso = ((preguntaActual + 1) / 70) * 100

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2 sm:p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-800 truncate">{especialidadSeleccionada}</h2>
                  <p className="text-gray-600 text-sm truncate">
                    {student.nombres} {student.apellidos}
                  </p>
                </div>
                <div className="flex items-center gap-3 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-center">
                    <div className="text-lg sm:text-2xl font-bold text-blue-600">{formatTime(tiempoRestante)}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Tiempo restante</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg sm:text-2xl font-bold text-purple-600">{preguntaActual + 1}/70</div>
                    <div className="text-xs sm:text-sm text-gray-600">Pregunta</div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={terminarExamenAnticipado}
                    className="bg-red-600 hover:bg-red-700 text-xs sm:text-sm px-2 sm:px-3"
                  >
                    Terminar
                  </Button>
                </div>
              </div>
              <div>
                <Progress value={progreso} className="h-2" />
              </div>
            </div>
          </div>

          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mx-1 sm:mx-0">
            <CardHeader className="px-3 sm:px-6 py-3 sm:py-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2 sm:mb-3 text-xs">
                    {pregunta.materia}
                  </Badge>
                  <CardTitle className="text-base sm:text-xl text-gray-800 leading-relaxed">
                    {pregunta.pregunta}
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-3 sm:px-6 pb-4 sm:pb-6">
              <RadioGroup
                value={respuestaSeleccionada?.toString() || ""}
                onValueChange={(value) => setRespuestaSeleccionada(Number.parseInt(value))}
                className="space-y-3 sm:space-y-4"
              >
                {pregunta.opciones.map((opcion, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-2 sm:p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <RadioGroupItem value={index.toString()} id={`opcion-${index}`} className="mt-1" />
                    <Label
                      htmlFor={`opcion-${index}`}
                      className="flex-1 cursor-pointer text-gray-700 leading-relaxed text-sm sm:text-base"
                    >
                      {String.fromCharCode(65 + index)}. {opcion}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex flex-col sm:flex-row justify-between gap-3 mt-6 sm:mt-8 pt-4 sm:pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={preguntaAnterior}
                  disabled={preguntaActual === 0}
                  className="px-4 sm:px-6 bg-transparent h-10 sm:h-auto order-2 sm:order-1"
                >
                  Anterior
                </Button>

                <div className="flex gap-3 order-1 sm:order-2">
                  {preguntaActual === 69 ? (
                    <Button
                      onClick={finalizarExamen}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-6 h-10 sm:h-auto flex-1 sm:flex-none"
                    >
                      Finalizar Examen
                    </Button>
                  ) : (
                    <Button
                      onClick={siguientePregunta}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 h-10 sm:h-auto flex-1 sm:flex-none"
                    >
                      Siguiente
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (step === "resultados") {
    const { correctas, incorrectas, noRespondidas, puntaje } = calcularResultados()
    const preguntas = bancoPreguntas[especialidadSeleccionada]
    const preguntasIncorrectas = respuestas
      .map((respuesta, index) => ({ respuesta, index, pregunta: preguntas[index] }))
      .filter((item) => item.respuesta !== -1 && item.respuesta !== item.pregunta.respuestaCorrecta)

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-2 sm:p-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="bg-gradient-to-r from-green-600 to-blue-600 p-3 sm:p-4 rounded-full">
                <Trophy className="h-8 w-8 sm:h-12 sm:w-12 text-white" />
              </div>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
              NeuroSim - Resultados
            </h1>
            <p className="text-gray-600 text-sm sm:text-lg px-2">
              {student.nombres} {student.apellidos} - {especialidadSeleccionada}
            </p>
            <div className="mt-3 sm:mt-4">
              <Button
                onClick={imprimirRetroalimentacion}
                variant="outline"
                className="bg-white hover:bg-gray-50 border-gray-300 text-sm sm:text-base px-3 sm:px-4"
              >
                📄 Imprimir Retroalimentación
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8 px-2 sm:px-0">
            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-3 sm:p-6">
                <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">{correctas}</div>
                <div className="text-xs sm:text-sm text-gray-600">Correctas</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-3 sm:p-6">
                <div className="text-2xl sm:text-3xl font-bold text-red-600 mb-1 sm:mb-2">{incorrectas}</div>
                <div className="text-xs sm:text-sm text-gray-600">Incorrectas</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-3 sm:p-6">
                <div className="text-2xl sm:text-3xl font-bold text-gray-600 mb-1 sm:mb-2">{noRespondidas}</div>
                <div className="text-xs sm:text-sm text-gray-600">No respondidas</div>
              </CardContent>
            </Card>
            <Card className="text-center shadow-lg border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-3 sm:p-6">
                <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">{puntaje.toFixed(1)}%</div>
                <div className="text-xs sm:text-sm text-gray-600">Puntaje final</div>
              </CardContent>
            </Card>
          </div>

          {preguntasIncorrectas.length > 0 && (
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-6 mx-2 sm:mx-0">
              <CardHeader className="px-3 sm:px-6">
                <CardTitle className="text-lg sm:text-2xl text-gray-800 flex items-center gap-2">
                  <Book className="h-5 w-5 sm:h-6 sm:w-6 text-red-600" />
                  Retroalimentación - Preguntas Incorrectas
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Revisa las explicaciones para mejorar tu comprensión
                </CardDescription>
              </CardHeader>
              <CardContent className="px-3 sm:px-6">
                <div className="space-y-4 sm:space-y-6">
                  {preguntasIncorrectas.map((item, idx) => (
                    <div key={idx} className="border-l-4 border-red-500 pl-3 sm:pl-4 py-3 bg-red-50 rounded-r-lg">
                      <div className="mb-3">
                        <Badge variant="destructive" className="mb-2 text-xs">
                          Pregunta {item.index + 1} - {item.pregunta.materia}
                        </Badge>
                        <h4 className="font-semibold text-gray-800 mb-2 text-sm sm:text-base">
                          {item.pregunta.pregunta}
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:gap-4 mb-4">
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-red-700 mb-1">Tu respuesta:</p>
                          <p className="text-xs sm:text-sm text-red-600 bg-red-100 p-2 rounded">
                            {String.fromCharCode(65 + item.respuesta)}. {item.pregunta.opciones[item.respuesta]}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-medium text-green-700 mb-1">Respuesta correcta:</p>
                          <p className="text-xs sm:text-sm text-green-600 bg-green-100 p-2 rounded">
                            {String.fromCharCode(65 + item.pregunta.respuestaCorrecta)}.{" "}
                            {item.pregunta.opciones[item.pregunta.respuestaCorrecta]}
                          </p>
                        </div>
                      </div>

                      <div className="bg-white p-3 sm:p-4 rounded-lg border border-gray-200">
                        <h5 className="font-semibold text-gray-800 mb-2 flex items-center gap-2 text-sm sm:text-base">
                          <AlertCircle className="h-4 w-4 text-blue-600" />
                          Explicación:
                        </h5>
                        <p className="text-gray-700 mb-3 leading-relaxed text-sm sm:text-base">
                          {item.pregunta.explicacion}
                        </p>
                        <div className="text-xs text-gray-500 border-t pt-2">
                          <strong>Fuente:</strong> {item.pregunta.fuente}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-6 mx-2 sm:mx-0">
            <CardContent className="p-4 sm:p-6 text-center">
              {puntaje >= 70 ? (
                <div>
                  <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl sm:text-2xl font-bold text-green-600 mb-2">¡Excelente trabajo!</h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    Has obtenido un puntaje aprobatorio. Continúa preparándote para alcanzar la excelencia.
                  </p>
                </div>
              ) : (
                <div>
                  <AlertCircle className="h-12 w-12 sm:h-16 sm:w-16 text-orange-600 mx-auto mb-4" />
                  <h3 className="text-xl sm:text-2xl font-bold text-orange-600 mb-2">¡Sigue preparándote!</h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    Revisa las explicaciones y practica más. Cada simulacro te acerca a tu meta.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="text-center px-2 sm:px-0">
            <Button
              onClick={reiniciarSimulacro}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 sm:px-8 py-3 text-base sm:text-lg w-full sm:w-auto"
            >
              Realizar Nuevo Simulacro
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return null
}

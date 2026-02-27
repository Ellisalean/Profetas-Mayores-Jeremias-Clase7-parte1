
import { Lesson } from '../types';

export const COUNSELING_LESSON: Lesson = {
  id: "ezequiel-clase-7",
  title: "Ezequiel: El Profeta Cautivo",
  subtitle: "Profecías antes de la caída de Jerusalén (Parte 1)",
  totalSlides: 9,
  duration: "45 min",
  objectives: [
    "Comprender el contexto del ministerio de Ezequiel en Babilonia.",
    "Analizar las visiones de la gloria de Dios y el llamado como atalaya.",
    "Interpretar los actos simbólicos y alegorías sobre el juicio de Jerusalén.",
    "Reconocer la enseñanza de Ezequiel sobre la responsabilidad individual."
  ],
  slides: [
    {
      id: "slide-1",
      type: "intro",
      title: "Ezequiel",
      subtitle: "El Profeta Cautivo",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/94726124-2777-490b-b76a-396d2baff759_rw_1920.png?h=d8d2e5b7abfbb7d3c4ec308daab5c096",
        position: "background",
        effect: "overlay-dark"
      },
      content: "Sacerdote y profeta llamado a ministrar en tierra extranjera. A orillas del río Quebar en Babilonia, Ezequiel recibe visiones apocalípticas de la gloria de Dios."
    },
    {
      id: "slide-2",
      type: "grid-cards",
      title: "Perfil del Profeta",
      subtitle: "Contexto Histórico",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/0f11d45c-25f6-4118-b006-f79b4af13be7_rw_1920.png?h=bc4316c3c8bd3fb375625513171ec714",
        position: "background"
      },
      interaction: {
        type: "grid-cards",
        revealItems: [
          {
            title: "Identidad",
            text: "Sacerdote llevado cautivo en 597 a.C.",
            icon: "User",
            longContent: "Su nombre significa 'Dios fortalece'. Era de Jerusalén pero ministró a los cautivos de Judá en Babilonia, a orillas del río Quebar."
          },
          {
            title: "Ministerio",
            text: "593–571 a.C. (23 años)",
            icon: "Calendar",
            longContent: "A diferencia de Isaías y Jeremías que profetizaron por 40 años, el ministerio de Ezequiel duró 23 años. La caída de Jerusalén (586 a.C.) marca la línea divisoria de su obra."
          },
          {
            title: "Estilo Único",
            text: "Visiones apocalípticas y actos simbólicos.",
            icon: "Eye",
            longContent: "Ezequiel es único entre los profetas mayores por su uso intensivo de imágenes apocalípticas y representaciones dramáticas para ilustrar el mensaje divino."
          }
        ]
      }
    },
    {
      id: "slide-3",
      type: "stepped-overlay",
      title: "El Llamado y la Visión",
      subtitle: "Capítulos 1 al 3",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/343a75f5-bd11-404f-8468-fee8130074e7_rw_1920.png?h=85437b9669ab26b589124d9c2cf5c410",
        position: "background"
      },
      interaction: {
        type: "stepped-reveal",
        revealItems: [
          {
            title: "La Gloria de Dios",
            text: "Un viento tempestuoso y visiones divinas.",
            icon: "CloudLightning",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/343a75f5-bd11-404f-8468-fee8130074e7_rw_1920.png?h=85437b9669ab26b589124d9c2cf5c410",
            longContent: "A los 30 años, la edad en que los levitas iniciaban su ministerio, los cielos se abrieron. Mientras Isaías vio la santidad de Dios, Ezequiel contempló Su gloria en medio de una tormenta."
          },
          {
            title: "El Rollo Dulce",
            text: "Alimentar el alma antes de predicar.",
            icon: "ScrollText",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/62c1ccfb-b681-430b-985a-23d9c104da27_rw_1920.png?h=53412f5b7ccca655937121f996cda2b2",
            longContent: "Dios le ordenó comer un rollo escrito por ambos lados. Al comerlo, fue dulce como la miel. Simboliza que el mensajero debe asimilar la Palabra de Dios internamente antes de proclamarla."
          },
          {
            title: "El Atalaya",
            text: "Responsabilidad de amonestar.",
            icon: "Bell",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/128d1d19-dc9b-41ad-b8fc-ca22d08d6531_rw_1920.png?h=b57d0c9f634f763f9d18183f87da45dc",
            longContent: "Fue puesto por atalaya a la casa de Israel. Si no amonestaba al impío, Dios demandaría su sangre. Una advertencia solemne sobre la responsabilidad del ministerio."
          }
        ]
      }
    },
    {
      id: "slide-4",
      type: "flashcards",
      title: "El Predicador Dramático",
      subtitle: "Cuatro Actos Simbólicos (Cap. 4-5)",
      visual: {
        type: "image",
        source: "https://images.unsplash.com/photo-1518998053401-a41c24c2a5ce?q=80&w=1920&auto=format&fit=crop",
        position: "background"
      },
      interaction: {
        type: "flashcards",
        revealItems: [
          {
            title: "El Ladrillo (Sitio)",
            text: "Elementos cotidianos para mostrar el juicio inminente.",
            icon: "Box",
            image: "https://www.materialesjerez.com.mx/wp-content/uploads/2019/10/Pared-ladrillo.jpg",
            longContent: "Dibujó Jerusalén sobre un adobe (ladrillo) y puso armas de sitio contra ella, significando la inminente invasión babilónica."
          },
          {
            title: "El Acostarse (Exilio)",
            text: "Cargar el pecado de la nación (390 y 40 días).",
            icon: "Bed",
            image: "https://españasemueve.es/wp-content/uploads/2025/07/acostarse-pronto-esm.jpg",
            longContent: "390 días sobre un lado por Israel y 40 días por Judá, cargando simbólicamente los pecados y representando los años de castigo."
          },
          {
            title: "La Dieta de Escasez (Hambre)",
            text: "Representa la angustia del asedio.",
            icon: "Scale",
            image: "https://cdn0.ecologiaverde.com/es/posts/0/4/5/escasez_de_alimentos_que_es_causas_y_soluciones_4540_600.jpg",
            longContent: "Ezequiel debía medir cuidadosamente la pequeña cantidad de alimento y bebida que podía tomar, simbolizando que Jerusalén sería afligida con hambre durante el sitio."
          },
          {
            title: "La Navaja (Destrucción)",
            text: "El cabello esparcido, quemado y cortado.",
            icon: "Scissors",
            image: "https://wolffindustries.com/cdn/shop/products/N3180S_900x565_519d6475-e946-4dc5-9675-2c0c62ec9330.jpg?v=1553280727",
            longContent: "Afeitarse y dividir el cabello en tercios: un tercio quemado (hambre/enfermedad), un tercio cortado (espada), y un tercio esparcido al viento (exilio)."
          }
        ]
      }
    },
    {
      id: "slide-5",
      type: "hotspot-reveal",
      title: "Idolatría en el Templo",
      subtitle: "Visiones de Corrupción (Cap. 8)",
      visual: {
        type: "map",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/5d822e8b-c53b-4f96-b275-4e5f8410bbfb_rw_1920.png?h=565dc508df47aafa4092ea80da78428f",
        position: "background"
      },
      interaction: {
        type: "hotspots",
        revealItems: [
          {
            title: "Imagen del Celo",
            text: "Al norte del altar.",
            x: 63, y: 20,
            icon: "Image",
            longContent: "Una representación idolátrica que provocaba el celo de Dios, instalada descaradamente en el recinto sagrado."
          },
          {
            title: "Cuarto Secreto",
            text: "70 ancianos ofreciendo incienso.",
            x: 30, y: 55,
            icon: "Users",
            longContent: "Los líderes de Israel adorando figuras de animales e ídolos dibujados en la pared, creyendo que Dios no los veía."
          },
          {
            title: "Adoradores del Sol",
            text: "De espaldas al templo.",
            x: 70, y: 60,
            icon: "Sun",
            longContent: "25 varones entre el atrio y el altar, dándole la espalda a Dios para postrarse hacia el oriente adorando al sol."
          }
        ]
      }
    },
    {
      id: "slide-6",
      type: "hermeneutics",
      title: "El Castigo y la Promesa",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/96059f07-bbc1-42a3-b804-56b37a4a9460_rw_1920.png?h=13b7893976077a02f91c46d3842846c2",
        position: "left"
      },
      content: "La gloria de Dios abandona el templo, pero deja una promesa de restauración espiritual.",
      interaction: {
        type: "click-reveal",
        revealItems: [
          {
            title: "La Shekiná se aparta",
            text: "La presencia de Dios sale por la puerta del este.",
            icon: "LogOut",
            longContent: "A causa de las abominaciones, la gloria de Dios se elevó de los querubines y abandonó el templo y la ciudad. El santuario quedó desolado espiritualmente antes de su destrucción física."
          },
          {
            title: "Corazón de Carne",
            text: "La promesa del Nuevo Pacto.",
            icon: "Heart",
            longContent: "Aun en el juicio, Dios promete: 'Les daré un corazón nuevo, y quitaré el corazón de piedra de en medio de su carne'. Una anticipación de la regeneración espiritual."
          }
        ]
      }
    },
    {
      id: "slide-7",
      type: "tabs-reveal",
      title: "Parábolas del Juicio",
      subtitle: "Alegorías y Responsabilidad (Cap. 12-19)",
      visual: {
        type: "image",
        source: "https://images.unsplash.com/photo-1474696100102-01b8519f06f3?q=80&w=1920&auto=format&fit=crop",
        position: "background"
      },
      interaction: {
        type: "tabs-reveal",
        revealItems: [
          {
            title: "La Esposa Infiel",
            text: "La historia de Jerusalén.",
            icon: "HeartOff",
            image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
            longContent: "Dios la recogió como una niña abandonada, la amó y la adornó. Pero ella cometió adulterio espiritual con Egipto, Asiria y Babilonia. A pesar de esto, Dios promete perdonarla al final."
          },
          {
            title: "Las Águilas y la Vid",
            text: "El juego político de Sedequías.",
            icon: "Bird",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/3c9683c6-058d-477a-999c-539ce7b6b88b_rw_1920.png?h=77153d4d3c8b7608d81de5e83fa97516",
            longContent: "La gran águila (Nabucodonosor) plantó una vid (Sedequías). Pero la vid buscó a otra águila (Egipto). Por quebrantar su juramento, Sedequías sería llevado cautivo a Babilonia."
          },
          {
            title: "Responsabilidad Individual",
            text: "El alma que pecare, esa morirá.",
            icon: "Scale",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/36fe5460-c0ee-4545-9f1a-761387905ea6_rw_1920.png?h=c3dacfbf3655f667b7218bc19b4b3141",
            longContent: "Refutando el proverbio 'Los padres comieron las uvas agrias, y los dientes de los hijos tienen la dentera'. Dios establece que cada persona es juzgada por sus propias acciones, no por las de sus ancestros."
          }
        ]
      }
    },
    {
      id: "slide-8",
      type: "quiz",
      title: "Evaluación de la Clase 7",
      visual: {
        type: "image",
        source: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1920&auto=format&fit=crop",
        position: "right"
      },
      interaction: {
        type: "multiple-choice",
        options: [
          {
            id: "q1",
            label: "¿Qué simbolizaba el acto de Ezequiel de comer el rollo?",
            options: [
              { id: "a1", label: "Que pasaría hambre durante el sitio.", isCorrect: false, feedback: "Incorrecto. El hambre se representó midiendo sus raciones de comida." },
              { id: "a2", label: "Que debía asimilar la Palabra de Dios antes de predicarla.", isCorrect: true, feedback: "¡Correcto! El rollo era dulce al paladar, simbolizando que el mensajero debe alimentarse primero." },
              { id: "a3", label: "Que el mensaje sería destruido.", isCorrect: false, feedback: "Incorrecto. Simbolizaba la internalización del mensaje." }
            ]
          },
          {
            id: "q2",
            label: "¿Qué enseñanza principal establece Ezequiel en el capítulo 18 sobre las 'uvas agrias'?",
            options: [
              { id: "b1", label: "La responsabilidad individual: el alma que pecare morirá.", isCorrect: true, feedback: "¡Exacto! Dios refutó la idea de que los hijos pagaban por los pecados de los padres." },
              { id: "b2", label: "Que la agricultura en Israel fracasaría.", isCorrect: false, feedback: "Incorrecto. Era un proverbio sobre la culpa generacional." },
              { id: "b3", label: "Que los padres deben ser castigados por los hijos.", isCorrect: false, feedback: "Incorrecto. La enseñanza es que cada uno responde por su propio pecado." }
            ]
          },
          {
            id: "q3",
            label: "¿Qué vio Ezequiel hacer a 25 varones en el templo?",
            options: [
              { id: "c1", label: "Orar arrepentidos frente al altar.", isCorrect: false, feedback: "Incorrecto. Estaban haciendo lo opuesto." },
              { id: "c2", label: "Adorar al sol dándole la espalda al templo de Dios.", isCorrect: true, feedback: "¡Correcto! Esta fue una de las mayores abominaciones que provocó la salida de la gloria de Dios." },
              { id: "c3", label: "Esconder los tesoros del templo.", isCorrect: false, feedback: "Incorrecto. Estaban cometiendo idolatría." }
            ]
          }
        ]
      }
    },
    {
      id: "slide-9",
      type: "completion",
      title: "Clase 7 Completada",
      subtitle: "Ezequiel (Parte 1)",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/0f11d45c-25f6-4118-b006-f79b4af13be7_rw_1920.png?h=bc4316c3c8bd3fb375625513171ec714",
        position: "background",
        effect: "vignette"
      },
      content: "Has explorado la primera parte del ministerio de Ezequiel, sus visiones de la gloria de Dios, sus dramáticos actos simbólicos y su llamado a la responsabilidad individual. Prepárate para la segunda parte."
    }
  ]
};


// src/data/tablesData.js
export const tablesData = {
    table1: {
      id: 1,
      nom: "Prévisions macroéconomiques",
      entete: ["AGRÉGATS MACROÉCONOMIQUES"],
      periodes: [
        { id: 1, valeur: "2024" },
        { id: 2, valeur: "2025" },
        { id: 3, valeur: "2026" }
      ],
      rubriques: [
        {
          id: 1,
          description: "PIB nominal (milliards d'Ariary)",
          valeurs: [
            { periode_id: 1, valeur: "78945,4" },
            { periode_id: 2, valeur: "88851,6" },
            { periode_id: 3, valeur: "99826,3" }
          ]
        },
        {
          id: 2,
          description: "Taux de croissance économique",
          valeurs: [
            { periode_id: 1, valeur: "4,4" },
            { periode_id: 2, valeur: "5,0" },
            { periode_id: 3, valeur: "5,2" }
          ]
        }
      ]
    },
    table3: {
      id: 3,
      nom: "Recettes fiscales intérieures",
      entete: ["NATURE D'IMPÔTS"],
      periodes: [
        { id: 1, valeur: "LFR 2024" },
        { id: 2, valeur: "LF 2025" }
      ],
      rubriques: [
        {
          id: 1,
          description: "Impôt sur les revenus",
          valeurs: [
            { periode_id: 1, valeur: "1179,0" },
            { periode_id: 2, valeur: "1411,4" }
          ]
        },
        {
          id: 2,
          description: "Impôt sur les revenus Salariaux et Assimilés",
          valeurs: [
            { periode_id: 1, valeur: "848,2" },
            { periode_id: 2, valeur: "889,9" }
          ]
        },
        {
          id: 3,
          description: "Impôt sur les revenus des Capitaux Mobiliers",
          valeurs: [
            { periode_id: 1, valeur: "78,2" },
            { periode_id: 2, valeur: "93,7" }
          ]
        }
      ]
    },
    table7: {
      id: 7,
      nom: "Ventilation des dépenses par rubrique",
      entete: ["RUBRIQUES"],
      periodes: [
        { id: 1, valeur: "LFR 2024" },
        { id: 2, valeur: "LF 2025" }
      ],
      rubriques: [
        {
          id: 1,
          description: "Intérêts de la dette",
          valeurs: [
            { periode_id: 1, valeur: "672,0" },
            { periode_id: 2, valeur: "756,5" }
          ]
        },
        {
          id: 2,
          description: "Dépenses courantes de solde (hors indemnités)",
          valeurs: [
            { periode_id: 1, valeur: "3 814,5" },
            { periode_id: 2, valeur: "3 846,4" }
          ]
        }
      ]
    }
  }
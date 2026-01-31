"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type Locale = "es" | "en";

type Strings = {
  appName: string;
  title: string;
  description: string;
  languageLabel: string;
  languageEs: string;
  languageEn: string;
  inputLabel: string;
  inputHint: string;
  inputPlaceholder: string;
  invalidPrefix: string;
  emptyPrompt: string;
  infoTitle: string;
  sectionTitles: {
    step1to4: string;
    step5to6: string;
    step7: string;
  };
  labels: {
    step: string;
    variables: string;
  };
  steps: {
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    step5: string;
    step6: string;
    step6b: string;
    step7a: string;
    step7b: string;
  };
  table: {
    tableLabel: string;
    group: string;
    numbers: string;
    difference: string;
    used: string;
    rowSingular: string;
    rowPlural: string;
    binaryToggle: string;
    binary: string;
    combination: string;
    primeTableTitle: string;
    prime: string;
    essential: string;
    essentialTitle: string;
    nonEssentialTitle: string;
    nonEssentialTableTitle: string;
    equivalentSolutions: string;
    solutionLabel: string;
    id: string;
    selected: string;
    noAvailable: string;
  };
  selectedTitle: string;
  simplificationTitle: string;
  resultLabel: string;
  stepsCopyrightLabel: string;
  pageCopyrightLabel: string;
};

const STRINGS: Record<Locale, Strings> = {
  es: {
    appName: "Quine–McCluskey",
    title: "Simplificador lógico",
    description:
      "Ingresa los términos (minterms) separados por comas para obtener las tablas de combinación, primos esenciales y la expresión simplificada.",
    languageLabel: "Idioma",
    languageEs: "ES",
    languageEn: "EN",
    inputLabel: "Términos",
    inputHint: "Se actualiza automáticamente al escribir.",
    inputPlaceholder: "Ej: 0,1,2,5,6,7",
    invalidPrefix: "Valores inválidos ignorados:",
    emptyPrompt: "Ingresa términos válidos para comenzar.",
    infoTitle: "Qué significa esta tabla",
    sectionTitles: {
      step1to4: "Paso 1 - 4 · Agrupación y combinación",
      step5to6: "Paso 5 - 6 · Primos e implicantes esenciales",
      step7: "Paso 7 · Simplificación final",
    },
    labels: {
      step: "Paso",
      variables: "Variables",
    },
    steps: {
      step1:
        "Los números son minterms: cada uno representa una fila de la tabla de verdad donde la función vale 1.",
      step2:
        "Se convierte cada minterm a binario y se agrupa por la cantidad de 1s. Por eso aparecen grupos 0, 1, 2, etc.",
      step3:
        "Se comparan grupos vecinos. Si dos términos solo cambian en un bit, se combinan y se marca con X que ya se usaron.",
      step4:
        "Se repite el proceso con las combinaciones nuevas hasta que no se pueda combinar más. Los que no se marcaron quedan como implicantes primos.",
      step5:
        "La tabla de implicantes primos muestra qué implicante cubre cada minterm. Una X en la columna de un minterm indica que ese implicante lo incluye.",
      step6:
        "Si un minterm solo tiene una X en toda su columna, entonces ese implicante es esencial: sin él, ese minterm quedaría descubierto.",
      step6b:
        "Los implicantes no esenciales se combinan para cubrir lo que falta con la menor cantidad de términos posible.",
      step7a:
        "Se toman los implicantes esenciales y la mejor combinación de los no esenciales. Cada fila se traduce a variables: si un bit es 1, la variable aparece; si es 0, aparece negada; si es “-”, esa variable se ignora.",
      step7b:
        "Se suman (con +) todos los términos obtenidos para formar la expresión booleana simplificada.",
    },
    table: {
      tableLabel: "Tabla",
      group: "Grupo",
      numbers: "Números",
      difference: "Diferencia",
      used: "Pasado",
      rowSingular: "fila",
      rowPlural: "filas",
      binaryToggle: "Ver tabla binaria",
      binary: "Binarios",
      combination: "Combinación",
      primeTableTitle: "Tabla de términos primos",
      prime: "Primo",
      essential: "esencial",
      essentialTitle: "Primos esenciales",
      nonEssentialTitle: "Primos no esenciales",
      nonEssentialTableTitle: "Tabla de términos primos no esenciales",
      equivalentSolutions: "Soluciones equivalentes",
      solutionLabel: "Solución",
      id: "ID",
      selected: "Seleccionado",
      noAvailable: "No disponible.",
    },
    selectedTitle: "Primos seleccionados",
    simplificationTitle: "Simplificación",
    resultLabel: "Resultado final:",
    stepsCopyrightLabel: "Copyright de los pasos:",
    pageCopyrightLabel: "Copyright del sitio:",
  },
  en: {
    appName: "Quine–McCluskey",
    title: "Logic Simplifier",
    description:
      "Enter the terms (minterms) separated by commas to get the combination tables, essential prime implicants, and the simplified expression.",
    languageLabel: "Language",
    languageEs: "ES",
    languageEn: "EN",
    inputLabel: "Terms",
    inputHint: "Updates automatically as you type.",
    inputPlaceholder: "Ex: 0,1,2,5,6,7",
    invalidPrefix: "Invalid values ignored:",
    emptyPrompt: "Enter valid terms to get started.",
    infoTitle: "What this table means",
    sectionTitles: {
      step1to4: "Steps 1 - 4 · Grouping and combining",
      step5to6: "Steps 5 - 6 · Prime implicants and essentials",
      step7: "Step 7 · Final simplification",
    },
    labels: {
      step: "Step",
      variables: "Variables",
    },
    steps: {
      step1:
        "The numbers are minterms: each one represents a truth-table row where the function is 1.",
      step2:
        "Each minterm is converted to binary and grouped by the number of 1s. That is why groups 0, 1, 2, etc. appear.",
      step3:
        "Neighbor groups are compared. If two terms differ by a single bit, they are combined and marked with an X to show they were used.",
      step4:
        "The process repeats with the new combinations until no more combinations are possible. Unmarked rows become prime implicants.",
      step5:
        "The prime implicant chart shows which implicant covers each minterm. An X in a minterm column means that implicant covers it.",
      step6:
        "If a minterm has only one X in its column, that implicant is essential: without it, the minterm would be uncovered.",
      step6b:
        "Non-essential implicants are combined to cover what remains with the fewest possible terms.",
      step7a:
        "Essential implicants and the best combination of non-essential ones are taken. Each row translates to variables: a 1 keeps the variable, a 0 negates it, and “-” means it is ignored.",
      step7b:
        "All resulting terms are summed (with +) to form the simplified Boolean expression.",
    },
    table: {
      tableLabel: "Table",
      group: "Group",
      numbers: "Numbers",
      difference: "Difference",
      used: "Used",
      rowSingular: "row",
      rowPlural: "rows",
      binaryToggle: "View binary table",
      binary: "Binaries",
      combination: "Combination",
      primeTableTitle: "Prime implicants table",
      prime: "Prime",
      essential: "essential",
      essentialTitle: "Essential primes",
      nonEssentialTitle: "Non-essential primes",
      nonEssentialTableTitle: "Non-essential prime table",
      equivalentSolutions: "Equivalent solutions",
      solutionLabel: "Solution",
      id: "ID",
      selected: "Selected",
      noAvailable: "Not available.",
    },
    selectedTitle: "Selected primes",
    simplificationTitle: "Simplification",
    resultLabel: "Final result:",
    stepsCopyrightLabel: "Steps copyright:",
    pageCopyrightLabel: "Site copyright:",
  },
};

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  strings: Strings;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem("locale");
    if (stored === "es" || stored === "en") {
      setLocale(stored);
      return;
    }
    const browser = window.navigator.language.toLowerCase();
    if (browser.startsWith("en")) {
      setLocale("en");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      strings: STRINGS[locale],
    }),
    [locale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

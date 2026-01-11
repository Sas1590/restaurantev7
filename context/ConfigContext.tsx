import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { db } from '../firebase';
import { ref, onValue, set } from 'firebase/database';

// 1. Define the AppConfig interface
interface AppConfig {
  brand: {
    logoUrl: string;
  };
  hero: {
    reservationFormTitle: string;
    reservationFormSubtitle: string;
    reservationPhoneNumber: string;
    reservationButtonText: string;
    stickyNoteText: string;
    backgroundImages: string[];
  };
  intro: {
    smallTitle: string;
    mainTitle: string;
    description: string;
  };
  philosophy: {
    sectionTitle: string;     // Title 1
    titleLine1: string;       // Title 2
    titleLine2: string;       // Title 3
    description: string;      // Main Description
    
    // New fields for the blocks
    cardTag: string;          // Note on the image
    productTitle: string;
    productDescription: string;
    historicTitle: string;
    historicDescription: string;
  };
  contact: {
    importantNoteTitle: string;
    importantNoteMessage1: string;
    importantNoteMessage2: string;
    phoneNumbers: string[];
    
    // Contact Form Config
    formTitle: string;
    formNameLabel: string;
    formEmailLabel: string;
    formPhoneLabel: string;
    formSubjectLabel: string;
    formMessageLabel: string;
    formButtonText: string;
  };
  navbar: {
    reserveButtonText: string;
  };
}

// 2. Define default values for the configuration (Fallback)
const defaultAppConfig: AppConfig = {
  brand: {
    logoUrl: "", 
  },
  hero: {
    reservationFormTitle: "Reserva la teva taula",
    reservationFormSubtitle: "Omple'l o truca'ns!",
    reservationPhoneNumber: "+34 654 321 987",
    reservationButtonText: "Reservar Ara!",
    stickyNoteText: "Obert tot l'any!",
    backgroundImages: [
      "/slides/slide1", 
      "/slides/slide2",
      "/slides/slide3"
    ],
  },
  intro: {
    smallTitle: "Filosofia",
    mainTitle: "Menjar típic català i casolà.",
    description: "\"Calçotades com al mas, cuina tradicional catalana i carns a la brasa amb llenya d’olivera. Gaudint de l'entorn històric i la tranquil·litat de la nostra terra.\""
  },
  philosophy: {
    sectionTitle: "Filosofia i Entorn",
    titleLine1: "Cuina amb ànima,",
    titleLine2: "arrelada a la terra.",
    description: "Més que un restaurant, som un refugi de tradició on el temps s'atura i els sabors expliquen històries antigues.",
    cardTag: "\"L'aroma dels nostres camps a la taula\"",
    productTitle: "Producte de Proximitat",
    productDescription: "Cuinem amb productes del \"troç\". Les nostres hortalisses venen directament dels horts veïns i treballem amb ramaders locals per oferir la millor qualitat, respectant el cicle de cada estació.",
    historicTitle: "Un entorn històric",
    historicDescription: "Situat a l'Ermita de la Paret Delgada, gaudiràs d'un paratge únic que inspira calma. Les parets de pedra i els antics murs contenen el pas del temps, convertint cada àpat en una celebració en companyia."
  },
  contact: {
    importantNoteTitle: "Important!",
    importantNoteMessage1: "Només acceptem reserves per telèfon.",
    importantNoteMessage2: "Per altres consultes, envieu el formulari. Gràcies!",
    phoneNumbers: ["977 84 08 70", "619 685 156"],
    
    formTitle: "Formulari de Contacte",
    formNameLabel: "El teu nom",
    formEmailLabel: "El teu email",
    formPhoneLabel: "El teu telèfon",
    formSubjectLabel: "Assumpte",
    formMessageLabel: "Missatge",
    formButtonText: "Enviar Missatge"
  },
  navbar: {
    reserveButtonText: "Reserva",
  }
};

// Helper para asegurar que siempre recibimos un array
const ensureArray = (data: any, fallback: string[]): string[] => {
  if (!data) return fallback;
  if (Array.isArray(data)) {
     return data.length > 0 ? data : fallback;
  }
  if (typeof data === 'object') return Object.values(data);
  return fallback;
};

// 3. Define the context type
interface ConfigContextType {
  config: AppConfig;
  updateConfig: (newConfig: Partial<AppConfig>) => void;
  isLoading: boolean;
}

// 4. Create the context
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

// 5. Create the ConfigProvider component
interface ConfigProviderProps {
  children: ReactNode;
}

export const ConfigProvider: React.FC<ConfigProviderProps> = ({ children }) => {
  const [config, setConfig] = useState<AppConfig>(defaultAppConfig);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const configRef = ref(db, 'websiteConfig');
    
    const unsubscribe = onValue(configRef, (snapshot) => {
      const data = snapshot.val();
      
      if (data) {
        // --- LÓGICA DE LIMPIEZA AUTOMÁTICA ---
        let firebaseImages = ensureArray(data.hero?.backgroundImages, []);
        const hasOldUnsplashImages = firebaseImages.some(img => img.includes('unsplash.com'));
        
        // Use default local images if Firebase is empty or has old unsplash links
        let finalImages = firebaseImages;
        if (hasOldUnsplashImages || firebaseImages.length === 0) {
           finalImages = defaultAppConfig.hero.backgroundImages;
        }
        // -------------------------------------

        setConfig({
            ...defaultAppConfig,
            ...data,
            brand: { 
                ...defaultAppConfig.brand, 
                ...(data.brand || {}),
                logoUrl: (data?.brand?.logoUrl !== undefined) ? data.brand.logoUrl : defaultAppConfig.brand.logoUrl
            },
            hero: { 
              ...defaultAppConfig.hero, 
              ...(data.hero || {}),
              backgroundImages: finalImages
            },
            intro: { ...defaultAppConfig.intro, ...(data.intro || {}) },
            philosophy: { ...defaultAppConfig.philosophy, ...(data.philosophy || {}) },
            contact: { 
              ...defaultAppConfig.contact, 
              ...(data.contact || {}),
              phoneNumbers: ensureArray(data.contact?.phoneNumbers, defaultAppConfig.contact.phoneNumbers)
            },
            navbar: { ...defaultAppConfig.navbar, ...(data.navbar || {}) },
        });
      } else {
        set(configRef, defaultAppConfig);
      }
      setIsLoading(false);
    }, (error) => {
      console.error("Error reading from Firebase:", error);
      setConfig(defaultAppConfig);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateConfig = (newConfig: Partial<AppConfig>) => {
    const updatedConfig = {
      ...config,
      ...newConfig,
      brand: { ...config.brand, ...newConfig.brand },
      hero: { ...config.hero, ...newConfig.hero },
      intro: { ...config.intro, ...newConfig.intro },
      philosophy: { ...config.philosophy, ...newConfig.philosophy },
      contact: { ...config.contact, ...newConfig.contact },
      navbar: { ...config.navbar, ...newConfig.navbar },
    };

    setConfig(updatedConfig);

    set(ref(db, 'websiteConfig'), updatedConfig).catch((error) => {
      console.error("Failed to save config to Firebase", error);
    });
  };

  return (
    <ConfigContext.Provider value={{ config, updateConfig, isLoading }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};
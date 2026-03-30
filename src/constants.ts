import { LocationHierarchy } from './types';

export const ETHIOPIAN_REGIONS = [
  "Afar",
  "Amhara",
  "Benishangul-Gumuz",
  "Central Ethiopia",
  "Gambela",
  "Harari",
  "Oromia",
  "Sidama",
  "Somali",
  "South Ethiopia",
  "South West Ethiopia",
  "Tigray",
  "Addis Ababa",
  "Dire Dawa"
];

export const ADDIS_ABABA_SUB_CITIES: Record<string, string[]> = {
  "Addis Ketema": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10"],
  "Akaky Kaliti": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10", "Woreda 11", "Woreda 12"],
  "Arada": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10"],
  "Bole": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10", "Woreda 11", "Woreda 12", "Woreda 13", "Woreda 14", "Woreda 15"],
  "Gulele": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10"],
  "Kirkos": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10"],
  "Kolfe Keranio": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10", "Woreda 11", "Woreda 12"],
  "Lideta": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10"],
  "Nifas Silk-Lafto": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10", "Woreda 11"],
  "Yeka": ["Woreda 1", "Woreda 2", "Woreda 3", "Woreda 4", "Woreda 5", "Woreda 6", "Woreda 7", "Woreda 8", "Woreda 9", "Woreda 10", "Woreda 11", "Woreda 12", "Woreda 13"]
};

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'am', name: 'Amharic (አማርኛ)' },
  { code: 'om', name: 'Afan Oromo' },
  { code: 'ti', name: 'Tigrigna (ትግርኛ)' }
];

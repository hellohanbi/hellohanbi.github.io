import ko from './ko.json'
import en from './en.json'

export const languages = {
  ko: '한국어',
  en: 'English',
}

export const defaultLang = 'ko'

export const ui = {
  ko: ko,
  en: en,
} as const

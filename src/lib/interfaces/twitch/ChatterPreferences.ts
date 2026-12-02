export interface ChatterPreferences {
  user_id: string;
  user_name: string;
  message_color: string;
  background_color: string;
  message_font: string;
  tts_voice: {
    fr: string;
    en: string;
  }
  tts_image: string;
}

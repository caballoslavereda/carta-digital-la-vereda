// Mapping of dish names (Spanish) to their images
import croquetaBoletus from '@/assets/dishes/croqueta-boletus.jpg';
import croquetaJamon from '@/assets/dishes/croqueta-jamon.jpg';
import gildaVereda from '@/assets/dishes/gilda-vereda.jpg';
import zamburinaKimchi from '@/assets/dishes/zamburina-kimchi.jpg';

// Map dish names to images - keys should match the Spanish dish name from carta_es
export const dishImages: Record<string, string> = {
  'Croqueta de boletus': croquetaBoletus,
  'Croqueta de jamón ibérico': croquetaJamon,
  'Gilda La Vereda 2.0': gildaVereda,
  'Zamburiña gratinada con kimchi y un toque de sésamo': zamburinaKimchi,
};

// Helper function to get dish image by name
export const getDishImage = (platoEs: string): string | null => {
  return dishImages[platoEs] || null;
};

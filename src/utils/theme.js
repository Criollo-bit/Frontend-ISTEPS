// src/utils/theme.js

/**
 * Aplica los colores dinámicos al root del documento utilizando variables CSS.
 * @param {Object} colors - Objeto con los 11 campos de color provenientes del backend.
 */
export const applyTheme = (colors) => {
  if (!colors) return;

  const root = document.documentElement;

  // Mapeo de los campos del Backend a variables CSS globales
  const themeMap = {
    '--color-primario': colors.color_primario,
    '--color-secundario': colors.color_secundario,
    '--color-fondo': colors.color_fondo,
    '--color-texto-titulos': colors.color_texto_titulos,
    '--color-texto-titulos2': colors.color_texto_titulos2,
    '--color-texto-titulo-alt': colors.color_texto_tituloalternativo,
    '--color-texto': colors.color_texto,
    '--color-navbar': colors.color_navbar,
    '--color-footer': colors.color_footer,
    '--color-botones': colors.color_botones,
    '--color-iconos': colors.color_iconos_transparencia,
  };

  // Inyección de variables en el DOM (root)
  Object.entries(themeMap).forEach(([variable, value]) => {
    if (value) {
      root.style.setProperty(variable, value);
    }
  });
};

/**
 * Tema de respaldo (Fallback) con los colores originales de ISTEPS.
 * Se usa mientras la API carga o en caso de error.
 */
export const defaultTheme = {
  color_primario: '#407978',
  color_secundario: '#608045',
  color_fondo: '#F8F5E6',
  color_texto_titulos: '#407978',
  color_texto_titulos2: '#608045',
  color_texto_tituloalternativo: '#002B5B',
  color_texto: '#2D3748',
  color_navbar: '#F8F5E6',
  color_footer: '#2D3748',
  color_botones: '#608045',
  color_iconos_transparencia: '#3D5A32',
};
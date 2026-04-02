import { createTheme } from '@mui/material/styles';
import { base } from './base';
import { lightPalette, lightComponents } from './light';
import { darkPalette, darkComponents } from './dark';

export const createAppTheme = (mode) => {
  const palette = mode === 'dark' ? darkPalette : lightPalette;
  const components = mode === 'dark' ? darkComponents : lightComponents;

  return createTheme({
    ...base,
    palette: {
      mode,
      ...palette,
    },
    components: {
      ...base.components,
      ...components,
    },
  });
};

export default createAppTheme('light');

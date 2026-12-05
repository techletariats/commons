import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
    theme: create({
        base: 'light',
        brandTitle: 'Commons by Techletariats',
        brandUrl: 'https://github.com/techletariats/commons',
    }),
});

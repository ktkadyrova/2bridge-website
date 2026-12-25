const dictionaries = {
    ru: () => import('../../messages/ru.json').then((module) => module.default),
    hy: () => import('../../messages/hy.json').then((module) => module.default),
}

export const getDictionary = async (locale: 'ru' | 'hy' | string) => {
    const l = (locale === 'hy' ? 'hy' : 'ru') as 'ru' | 'hy';
    return dictionaries[l]();
}

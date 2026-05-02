export interface RawNavLinkType {
    name: { en: string; zh: string };
    href: string;
    target?: string;
}
export const routerLinks = {
    website: 'https://wikitruth.xyz',
    appIpfs: 'https://app.wikitruth.eth.limo',
    // betaIpfs: 'https://beta.wikitruth.eth.limo',
    app: 'https://app.wikitruth.xyz',
    blogs: 'https://blogs.wikitruth.xyz',
    docs: 'https://docs.wikitruth.xyz',
    docsStatus: 'https://docs.wikitruth.xyz/status',
}

export const navLinks_self: RawNavLinkType[] = [
    // { name: { en: 'Home', zh: '首页', },
    //     href: "/", target: "_self" },
    { name: { en: 'Blogs', zh: '博客列表', },
        href: "/blogs", target: "_self" },
];

export const navLinks_blank: RawNavLinkType[] = [
    { name: { en: 'landing', zh: '落地页', },
        href:routerLinks.website, target:"_blank"},
    { name: { en: 'docs', zh: '文档', },
        href:routerLinks.docs, target:"_blank"},
];

import {FaTelegramPlane} from 'react-icons/fa';
import {PROJECT_NAME} from "./project";
import { AiOutlineDiscord, AiOutlineX, AiOutlineGithub, AiOutlineMail } from 'react-icons/ai';

export const socials = {
    twitter: 'https://x.com/WikiTruthLabs',
    telegram: 'https://t.me/+kKfEGJ6Ua2FhYjI1',
    github: 'https://github.com/WikiTruth-web3',
    discord: 'https://discord.gg/KVDs7CFSr2',
    email: 'mailto:wikitruth@proton.me',
    emailText: 'wikitruth@proton.me',
    mirror: 'https://paragraph.com/@wikitruth',
    rootdata: 'https://www.rootdata.com/projects/detail/WikiTruth?k=MjMyMjI%3D'
}


export const socialLinks = [
    {
        name: 'twitter',
        icon: AiOutlineX,
        href: socials.twitter,
        label: 'Twitter'
    },
    {
        name: 'telegram',
        icon: FaTelegramPlane,
        href: socials.telegram,
        label: 'Telegram'
    },
    {
        name: 'github',
        icon: AiOutlineGithub,
        href: socials.github,
        label: 'GitHub'
    },
    {
        name: 'discord',
        icon: AiOutlineDiscord,
        href: socials.discord,
        label: 'Discord'
    },
    {
        name: 'email',
        icon: AiOutlineMail,
        href: socials.email,
        label: 'Email'
    },
];

export const introInSocial = {
    description: {en: `${PROJECT_NAME.full} is a decentralized "whistleblower bounty" and "crime evidence" trading market. Here, you can buy and sell evidence of crimes, and earn rewards for providing valuable information.`,
                zh: `${PROJECT_NAME.full} 是一个去中心化的“吹哨者赏金”和“犯罪证据”交易市场。在这里，您可以买卖犯罪证据，并因提供有价值的信息而获得奖励。`},
}
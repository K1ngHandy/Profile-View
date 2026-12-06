import {
	logoLight,
	banner,
	githubIconBlack,
	tikTokIconBlack,
	whatsappIconGreen,
	instagramIconColor,
	threadsIconBlack,
	indeedIconBlue,
	redditIcon,
	usmcIcon,
	youtubeIcon,
	blueskyIconBlue,
	wcupaIcon,
	bloomIcon,
	autoTrainingIcon,
} from "../assets/images";

export const profile = {
	id: "profile",
	username: "K1ngHandy",
	location: "Downingtown, PA 🇺🇸",
	logo: logoLight,
	banner: banner,
	alt: "K1ngHandy Logo",
	bannerAlt: "Flower of life banner with elemental lion coin",
};

const username = profile.username;

const linksData = [
	{
		id: "music",
		icon: logoLight,
		name: "Phrasing",
		alt: "K1ngHandy - Phrasing",
		url: "https://www.youtube.com/watch?v=O2GVLF2Ygjs",
	},
	{
		id: "github",
		icon: githubIconBlack,
		name: "GitHub",
		alt: "GitHub",
		url: `https://github.com/${username}`,
	},
	{
		id: "youtube",
		icon: youtubeIcon,
		name: "YouTube",
		alt: "YouTube",
		url: `https://www.youtube.com/@${username}`,
	},
	{
		id: "indeed",
		icon: indeedIconBlue,
		name: "Indeed",
		alt: "Indeed",
		url: "https://profile.indeed.com/p/stephenh-uaweqfx",
	},
	{
		id: "bluesky",
		icon: blueskyIconBlue,
		name: "Bluesky",
		alt: "Bluesky",
		url: `https://bsky.app/profile/${username}.xyz`,
	},
	{
		id: "tiktok",
		icon: tikTokIconBlack,
		name: "TikTok",
		alt: "TikTok",
		url: `https://www.tiktok.com/@${username}?_t=ZT-8tmP8GTOzNL&_r=1`,
	},
	{
		id: "instagram",
		icon: instagramIconColor,
		name: "Instagram",
		alt: "Instagram",
		url: `https://instagram.com/${username}`,
	},
	{
		id: "threads",
		icon: threadsIconBlack,
		name: "Threads",
		alt: "Threads",
		url: `https://www.threads.net/@${username}`,
	},
	{
		id: "reddit",
		icon: redditIcon,
		name: "Reddit",
		alt: "Reddit",
		url: `https://www.reddit.com/r/${username}/`,
	},
	{
		id: "usmc",
		icon: usmcIcon,
		name: "USMC",
		alt: "USMC Eagle, Globe, & Anchor",
		url: "https://www.marines.com/",
	},
	{
		id: "whatsapp",
		icon: whatsappIconGreen,
		name: "WhatsApp",
		alt: "WhatsApp",
		url: `https://whatsapp.com/channel/0029Vb4QSVPKLaHhn8SfS33K`,
	},
	{
		id: "wcupa",
		icon: wcupaIcon,
		name: "West Chester University of PA",
		alt: "West Chester University of PA",
		url: "https://www.wcupa.edu/",
	},
	{
		id: "bloom",
		icon: bloomIcon,
		name: "Bloom Institute of Technology",
		alt: "Bloom Institute of Technology",
		url: "https://www.bloomtech.com/",
	},
	{
		id: "auto",
		icon: autoTrainingIcon,
		name: "Automotive Training Center",
		alt: "Automotive Training Center",
		url: "https://autotraining.edu/",
	},
];

export default linksData;

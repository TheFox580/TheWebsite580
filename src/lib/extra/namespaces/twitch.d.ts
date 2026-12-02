declare namespace Twitch {
	interface PlayerOptions {
		channel: string;
		width: string | number;
		height: string | number;
		autoplay?: boolean;
    muted?: boolean;
    layout?: string;
		parent: string | string[];
		playsinline?: boolean;
	}

	class Player {
		constructor(id: string, options: PlayerOptions);
	}

	class Embed {
		constructor(id: string, options: PlayerOptions);
	}
}

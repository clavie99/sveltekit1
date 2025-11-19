export const manifest = {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.png","robots.txt","svelte-welcome.png","svelte-welcome.webp"]),
	mimeTypes: {".png":"image/png",".txt":"text/plain",".webp":"image/webp"},
	_: {
		client: {"start":{"file":"_app/immutable/entry/start.c7f43904.js","imports":["_app/immutable/entry/start.c7f43904.js","_app/immutable/chunks/index.c7d12da5.js","_app/immutable/chunks/singletons.75066b5e.js","_app/immutable/chunks/index.71cb5cf7.js","_app/immutable/chunks/parse.bee59afc.js"],"stylesheets":[],"fonts":[]},"app":{"file":"_app/immutable/entry/app.ec1b3f6d.js","imports":["_app/immutable/entry/app.ec1b3f6d.js","_app/immutable/chunks/index.c7d12da5.js"],"stylesheets":[],"fonts":[]}},
		nodes: [
			() => import('./server/nodes/0.js'),
			() => import('./server/nodes/1.js'),
			() => import('./server/nodes/2.js'),
			() => import('./server/nodes/3.js'),
			() => import('./server/nodes/4.js')
		],
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 2 },
				endpoint: null
			},
			{
				id: "/about",
				pattern: /^\/about\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 3 },
				endpoint: null
			},
			{
				id: "/todos",
				pattern: /^\/todos\/?$/,
				params: [],
				page: { layouts: [0], errors: [1], leaf: 4 },
				endpoint: null
			}
		],
		matchers: async () => {
			
			return {  };
		}
	}
};

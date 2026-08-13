export const paths = {
	home: () => "/",
	run: (id: string) => `/runs/${encodeURIComponent(id)}`,
	data: (id: string) => `/runs/${encodeURIComponent(id)}/data`,
};

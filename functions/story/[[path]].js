// Sends /story on this site to the member story page, which is its own project.
export const onRequest = ({ request, env }) => env.STORIES.fetch(request);

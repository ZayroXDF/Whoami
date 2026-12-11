import { getProjects, getProjectById, createProject, updateProject, deleteProject } from '../../api/projectsApi.js'
import { getBlogposts, getBlogpostById, createBlogpost, updateBlogpost, deleteBlogpost } from '../../api/blogpostsApi.js'

// Beide inhoudstypen gebruiken dezelfde beheerflow en hun bestaande API-functies.
export const contentTypes = {
    projects: { title: 'Projecten', singular: 'Project', path: '/beheer/projects', getAll: getProjects, get: getProjectById, create: createProject, update: updateProject, remove: deleteProject },
    blog: { title: 'Blogberichten', singular: 'Blogbericht', path: '/beheer/blog', getAll: getBlogposts, get: getBlogpostById, create: createBlogpost, update: updateBlogpost, remove: deleteBlogpost }
};

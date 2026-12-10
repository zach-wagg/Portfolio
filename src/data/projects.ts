import type { Project } from '../types';

export const projects: Project[] = [
    {
        id: 'project-0001',
        title: 'Battleship Project',
        description: 'A web application that allows you to play Battleship with a trained AI.',
        techStack: ['Python, JavaScript, HTML, CSS'],
        demoURL: 'https://example.com',
        markdownPath: 'docs/battleship.md'
    },
    {
        id: 'project-0002',
        title: 'Canvas Grades',
        description: 'A full-stack integration application connecting Canvas LMS with grade synchronization services.',
        techStack: ['NodeJS, TypeScript, React, Vite, Express, Ltijs SQLite, Sequelize, esbuild, Azure DevOps, Azure App Service'],
        demoURL: '',
        markdownPath: 'docs/canvasGrades.md'
    }
];
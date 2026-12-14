import type { Project } from '../types';

export const projects: Project[] = [
    {
        id: 'project-0001',
        title: 'Battleship Project',
        description: 'A web application that allows you to play Battleship with a trained AI.',
        techStack: ['Python, JavaScript, HTML, CSS'],
        demoURL: '',
        markdownPath: 'docs/battleship.md'
    },
    {
        id: 'project-0002',
        title: 'Canvas Grades',
        description: 'A full-stack integration application connecting Canvas LMS with grade synchronization services.',
        techStack: ['NodeJS, TypeScript, React, Vite, Express, Ltijs SQLite, Sequelize, esbuild, Azure DevOps, Azure App Service'],
        demoURL: '',
        markdownPath: 'docs/canvasGrades.md'
    },
    {
        id: 'project-0003',
        title: 'Roulette Mobile App',
        description: 'A neon-themed roulette game built with Flutter. The app provides a focused, landscape-only casino experience with animated wheel spins, direct number betting, common outside bets, preset bet amounts, and balance tracking.',
        techStack: ['Flutter, Dart'],
        demoURL: '',
        markdownPath: 'docs/rouletteMobileApp.md'
    },
    {
        id: 'project-0004',
        title: 'Steam Library and Achievement Tracker',
        description: 'A .NET console application that syncs your Steam library and achievement data to a local SQLite database, then prints a few personal library statistics.',
        techStack: ['C#, .NET 10, SQLite, Dapper, Steam Web API (REST, JSON), Harlequin, SQLite CLI'],
        demoURL: '',
        markdownPath: 'docs/steamLibraryAndAchievementTracker.md'
    }
];

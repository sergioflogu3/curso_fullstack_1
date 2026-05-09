import prisma from '../lib/prisma';

export const getAllProjects = async () => {
  return await prisma.project.findMany({
    include: { owner: true },
  });
};

export const getProjectById = async (id: string) => {
  return await prisma.project.findUnique({
    where: { id },
    include: { owner: true, members: true, tasks: true },
  });
};

export const createProject = async (projectData: any) => {
  return await prisma.project.create({
    data: projectData,
  });
};

export const updateProject = async (id: string, projectData: any) => {
  return await prisma.project.update({
    where: { id },
    data: projectData,
  });
};

export const deleteProject = async (id: string) => {
  return await prisma.project.delete({
    where: { id },
  });
};

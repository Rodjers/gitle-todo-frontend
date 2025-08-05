import fs from 'node:fs/promises';

export async function GET() {

    const tasksString = await fs.readFile('./db/tasks.json', 'utf8');

    const tasks = JSON.parse(tasksString);
    return Response.json(tasks);
}

export async function POST(request: Request) {
    const json = await request.json()
    await fs.writeFile('./db/tasks.json', JSON.stringify(json), 'utf8');
    return Response.json(json);
}
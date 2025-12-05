import { resolve } from "$app/paths";

export async function getRandomNumber(min: number, max: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(Math.floor(Math.random() * (max - min + 1)) + min)
        }, 1000)
    })
}
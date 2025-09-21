import { resolve } from "$app/paths";

export async function getRandomNumber(min: number, max: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(Math.floor(Math.random() * 10000))
        }, 1000)
    })
}
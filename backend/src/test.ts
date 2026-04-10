import { eliminateIndice } from './request_handler/partie/manche.ts';

async function main() {
    await eliminateIndice(1); // tu passes n'importe quel mancheId
}

main()
    .then(() => console.log("Test terminé"))
    .catch(err => console.error(err));
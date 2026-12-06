import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `RAWON SURABAYA
East Java's black beef soup, inky and nutty from kluwek.

Serves 4: 500 g beef brisket, 3 cm cubes; 1.5 L water; 5 kluwek; 6 shallots; 4 garlic cloves; 3 candlenuts; 2 cm turmeric; 2 cm galangal; 2 lemongrass, bruised; 4 kaffir lime leaves; 2 bay leaves; 1 tsp coriander; 1/2 tsp cumin; 2 tbsp oil; 1.5 tsp salt; 1 tsp sugar; 2 spring onions.

1. Crack kluwek, scoop out the black flesh; soak in 100 ml hot water 15 min until soft.
2. Blend shallots, garlic, candlenuts, turmeric, coriander, cumin, kluwek and its soaking water to a smooth paste.
3. Boil beef in the water; skim foam, simmer on low 45 min.
4. Fry paste in oil over medium heat with galangal, lemongrass and leaves 5 min, until fragrant, dark, and oil glistens at the edges.
5. Stir paste, salt and sugar into the beef; simmer 45-60 min more until fork-tender and inky black.
6. Serve over rice topped with short bean sprouts, halved salted egg, sambal, lime, fried shallots, spring onions.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");

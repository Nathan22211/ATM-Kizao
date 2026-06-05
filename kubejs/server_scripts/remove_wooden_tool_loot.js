// Remove vanilla wooden tools from all loot sources.
// lootTables: strips entries from datapack loot tables (visible in recipe viewers).
// modifiers: catches items added dynamically by global loot modifiers.

let WOODEN_TOOLS = [
    'minecraft:wooden_sword',
    'minecraft:wooden_pickaxe',
    'minecraft:wooden_axe',
    'minecraft:wooden_shovel',
    'minecraft:wooden_hoe'
]

LootJS.lootTables(event => {
    let tables = event.modifyLootTables(/.*/)
    for (let i = 0; i < WOODEN_TOOLS.length; i++) {
        tables.removeItem(WOODEN_TOOLS[i])
    }
})

LootJS.modifiers(event => {
    let modifier = event.addTableModifier(/.*/)
    for (let i = 0; i < WOODEN_TOOLS.length; i++) {
        modifier.removeLoot(WOODEN_TOOLS[i])
    }
})

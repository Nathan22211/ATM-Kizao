ToolTierEvents.register(event => {
    /**
     * This creates a new tool tier with the name 'Example', display color of pure white and level 3,
     * which is the same as iron. It can break all blocks below iron level and all blocks with the
     * same tier. It CANNOT break blocks at iron level. If you wish to change this
     * you have to modify the config to allow tiers to break the same level as them.
     */
    event.create("flint", 0xFFFFFF, 1)
    event.create("bronze", 0xFFFFFF, 2)

    /**
     * This creates a UNIQUE tier. Unique tiers can only break blocks with the exact same tier applied to them.
     * You can use this to make tools which can only break very specific blocks.
     */
    //event.create("another", 0xFFFFFF)
})



ToolTierEvents.tools('stone', event => {
    /**
     * This registers the 'example_mod:example_tool' item to the iron tier.
     * Only the exact resource location works here as tags are not built at this stage of the loading process yet.
     */
    event.add("primity:flint_axe")
    event.add("primity:flint_pickaxe")
    event.add("primity:flint_shovel")
    /**
     * Remove the given tier assigment from the item.
     * The tier parameter specified does not matter here, any tier will be removed
     */
    //event.remove("minecraft:wooden_sword")
})
ToolTierEvents.tools('iron', event => {
    /**
     * This registers the 'example_mod:example_tool' item to the iron tier.
     * Only the exact resource location works here as tags are not built at this stage of the loading process yet.
     */
    event.add("mekanismtools:bronze_pickaxe")
    event.add("mekanismtools:bronze_axe")
    event.add("mekanismtools:bronze_paxel")

    /**
     * Remove the given tier assigment from the item.
     * The tier parameter specified does not matter here, any tier will be removed
     */
    //event.remove("minecraft:wooden_sword")
})
ToolTierEvents.tools('diamond', event => {
    /**
     * This registers the 'example_mod:example_tool' item to the iron tier.
     * Only the exact resource location works here as tags are not built at this stage of the loading process yet.
     */
    event.add("mekanismtools:steel_pickaxe")
    event.add("mekanismtools:steel_axe")
    event.add("mekanismtools:steel_paxel")

    /**
     * Remove the given tier assigment from the item.
     * The tier parameter specified does not matter here, any tier will be removed
     */
    //event.remove("minecraft:wooden_sword")
})
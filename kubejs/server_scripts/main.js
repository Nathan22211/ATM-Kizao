// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded server example script)')
//modular machines


ServerEvents.recipes(event =>{
    let post = PostBuilder.create()
    let contextual = ContextualBuilder.create()

    //item removeal (for replacement recipes)
    event.remove({ output: 'clayworks:kiln' })
    event.remove({ output: 'brickfurnace:brick_furnace' })
    event.remove({ output: 'minecraft:furnace' })
    event.remove({ output: 'minecraft:blast_furnace' })
    event.remove({ output: 'minecraft:smoker' })
    event.remove({ output: 'brickfurnace:brick_blast_furnace' })
    event.remove({ output: 'ascended_quark:holystone_furnace' })
    event.remove({ output: 'easy_villagers:auto_trader' })
    event.remove({ output: 'easy_villagers:iron_farm' })
    event.remove({ output: 'easy_villagers:farmer' })
    event.remove({ output: 'easy_villagers:breeder' })
    event.remove({ output: 'easy_piglins:barterer' })
    event.remove({ output: 'mekanism:metallurgic_infuser' })
    event.remove({ output: 'create:andesite_alloy' })
    event.remove({ output: 'mekanism:steel_casing' })
    event.remove({ output: 'alltheores:iron_plate' })
    event.remove({ output: 'minecraft:iron_bars' })
    event.remove({ output: 'minecraft:stone_axe' })
    event.remove({ output: 'minecraft:stone_hoe' })
    event.remove({ output: 'minecraft:stone_pickaxe' })
    event.remove({ output: 'minecraft:stone_shovel' })
    event.remove({ output: 'minecraft:stone_sword' })
    event.remove({ output: 'oritech:cooler_block' })
    event.remove({ output: 'oritech:magnetic_coil' })
    event.remove({ output: 'mekanism:crusher' })
    event.remove({ output: 'mekanismtools:steel_pickaxe' })
    event.remove({ output: 'mekanismtools:steel_axe' })
    event.remove({ output: 'mekanismtools:steel_hoe' })
    event.remove({ output: 'mekanismtools:steel_shovel' })
    event.remove({ output: 'mekanismtools:steel_sword' })
    event.remove({ output: 'mekanismtools:steel_paxel' })
    event.remove({ output: 'mekanismgenerators:heat_generator' })
    event.remove({ output: 'mekanismgenerators:wind_generator' })
    event.remove({ output: 'alloy_smelter:forge_controller_tier1' })
    event.remove({ output: 'alltheores:steel_ingot', type: 'minecraft:blasting' })
    event.remove({ output: 'alltheores:steel_ingot', type: 'minecraft:smelting' })
    event.remove({ output: 'minecraft:deepslate', type: 'minecraft:smelting' })
    event.remove({ output: 'minecraft:iron_block', type: 'minecraft:smelting' })
    event.remove({ output: 'minecraft:iron_nugget', type: 'minecraft:smelting' })
    event.remove({ output: 'mekanism:ingot_lead', type: 'minecraft:smelting' })
    event.remove({ output: 'mekanism:block_lead', type: 'minecraft:smelting' })
    event.remove({ output: 'mekanism:ingot_osmium', type: 'brickfurnace:blasting' })
    event.remove({ output: 'mekanism:ingot_osmium', type: 'minecraft:smelting' })
    event.remove({ output: 'minecraft:iron_ingot', type: 'minecraft:smelting' })
    event.remove({ output: 'alltheores:iridium_ingot', type: 'minecraft:smelting' })
    event.remove({ output: 'minecraft:iron_ingot', type: 'minecraft:blasting' })
    event.remove({ output: 'mekanism:ingot_osmium', type: 'minecraft:blasting' })
    event.remove({ output: 'minecraft:copper_ingot', type: 'brickfurnace:smelting' })
    event.remove({ output: 'create:zinc_ingot', type: 'brickfurnace:smelting' })
    
    //item removal (duplicate recipes)
    event.remove({ output: 'create:iron_sheet' })
    event.remove({ id: 'alltheores:crafting/steel/alloy_blending_from_dust' })
    //item removeal (not usable in game)
    event.remove({ output: 'easy_villagers:trader' })

    ///custom macheniery gunpowder power plant
    event.recipes.custommachinery.custom_machine("custommachinery:gunpowder_pp", 100)
    .requireItem("#c:gunpowders")
    .produceEnergyPerTick(40)

    //lychee recipes
    event.recipes.lychee.item_inside(
        [
            SizedIngredientWrapper.of("minecraft:dirt")
        ],
        BlockPredicateWrapper.block("minecraft:water"),
        [
            post.dropItem("minecraft:mud")
        ]
    )
    event.recipes.lychee.item_burning(
        SizedIngredientWrapper.of("#c:dusts/steel"),
        [
            post.withChance(0.6).dropItem("mekanism:ingot_steel")
        ]
    )
    //tool recipes
    //steel tools
    event.shaped(
        Item.of('mekanismtools:steel_pickaxe', 1),
        [
            'AAA',
            ' C ',
            ' C '
        ],
        {
            A: '#c:ingots/steel',
            C: 'minecraft:stick'
        }
    )
    event.shaped(
        Item.of('mekanismtools:steel_shovel', 1),
        [
            'A',
            'C',
            'C'
        ],
        {
            A: '#c:ingots/steel',
            C: 'minecraft:stick'
        }
    )
    event.shaped(
        Item.of('mekanismtools:steel_axe', 1),
        [
            'AA',
            'CA',
            'C '
        ],
        {
            A: '#c:ingots/steel',
            C: 'minecraft:stick'
        }
    )
    event.shaped(
        Item.of('mekanismtools:steel_hoe', 1),
        [
            'AA',
            'C ',
            'C '
        ],
        {
            A: '#c:ingots/steel',
            C: 'minecraft:stick'
        }
    )
    event.shaped(
        Item.of('mekanismtools:steel_sword', 1),
        [
            'A',
            'A',
            'C'
        ],
        {
            A: '#c:ingots/steel',
            C: 'minecraft:stick'
        }
    )
    event.shaped(
        Item.of('mekanismtools:steel_paxel', 1),
        [
            'DAB',
            ' C ',
            ' C '
        ],
        {
            A: 'mekanismtools:steel_axe',
            B: 'mekanismtools:steel_shovel',
            D: 'mekanismtools:steel_pickaxe',
            C: 'minecraft:stick'
        }
    )
    //block recipes
    event.shaped(
        Item.of('minecraft:iron_bars', 8),
        [
            'AAA',
            'AAA'
        ],
        {
            A: 'kubejs:rolled_iron_rod'
        }
    )
    event.shapeless(
        Item.of('minecraft:packed_mud', 1), // arg 1: output
        [
          'minecraft:mud',
          '#minecraft:tall_flowers', 	       // arg 2: the array of inputs
        ]
      )
    event.shapeless(
        Item.of('minecraft:packed_mud', 1), // arg 1: output
        [
          'minecraft:mud',
          '#minecraft:flowers',
          '#minecraft:flowers' 	       // arg 2: the array of inputs
        ]
      )
    event.shapeless(
        Item.of('minecraft:stick', 1), // arg 1: output
        [
          '#minecraft:saplings' 	       // arg 2: the array of inputs
        ]
      )
    event.shapeless(
        Item.of('mekanism:dust_steel', 1), // arg 1: output
        [
          '#c:dusts/iron',
          '#c:dusts/coal',
          '#c:dusts/coal' 	       // arg 2: the array of inputs
        ]
      )
    //cooking blocks
    event.shaped(
        Item.of('clayworks:kiln', 1),
        [
            'AAA',
            'A A',
            'BBB'
        ],
        {
            A: 'minecraft:cobblestone',
            B: 'minecraft:mud_bricks',
        }
    )
    event.shaped(
        Item.of('brickfurnace:brick_furnace', 1),
        [
            'BTB',
            'BOB',
            'BTB'
        ],
        {
            B: 'minecraft:brick',
            T: 'minecraft:terracotta',
            O: 'custommachinery:custom_machine_item[custommachinery:machine="custommachinery:fuel_furnace"]',
        }
    )
    // event.shaped(
    //     Item.of('ascended_quark:holystone_furnace', 1),
    //     [
    //         'AAA',
    //         'A A',
    //         'BBB'
    //     ],
    //     {
    //         A: 'aether:holystone',
    //         B: 'aether_beyond_parity:polished_holystone',
    //     }
    // )
    event.shaped(
        Item.of('minecraft:furnace', 1),
        [
            'AAA',
            'A A',
            'BBB'
        ],
        {
            A: 'minecraft:cobblestone',
            B: 'minecraft:smooth_stone',
        }
    )
    event.shaped(
        Item.of('brickfurnace:brick_blast_furnace', 1),
        [
            'CAC',
            'A A',
            'BBB'
        ],
        {
            A: '#c:ingots/steel',
            B: 'minecraft:terracotta',
            C: '#c:ingots/cast_iron'
        }
    )    
    event.shaped(
        Item.of('minecraft:blast_furnace', 1),
        [
            'CAC',
            'A A',
            'BBB'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:ingots/lead',
            C: '#c:ingots/cast_iron'
        }
    )
    event.shaped(
        Item.of('alloy_smelter:forge_controller_tier1', 1),
        [
            'AAA',
            'ABA',
            'AAA'
        ],
        {
            A: 'minecraft:bricks',
            B: 'brickfurnace:brick_blast_furnace',
        }
    )
    event.shaped(
        Item.of('minecraft:smoker', 1),
        [
            'A A',
            'CDC',
            'BBB'
        ],
        {
            A: 'minecraft:cobblestone',
            B: '#minecraft:logs',
            C: 'minecraft:iron_ingot',
            D: 'minecraft:coal'
        }
    )
    // easy villagers/piglins recipes
    event.shaped(
        Item.of('easy_villagers:auto_trader', 1),
        [
            'ABA',
            'BCB',
            'ADA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:glass_panes',
            C: 'quark:grate',
            D: 'hopperplus:netherite_hopper'
        }
    )
    event.shaped(
        Item.of('easy_piglins:barterer', 1),
        [
            'ABA',
            'BCB',
            'ADA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:glass_panes',
            C: 'minecraft:nether_brick_slab',
            D: 'hopperplus:golden_hopper'
        }
    )
    event.shaped(
        Item.of('easy_villagers:iron_farm', 1),
        [
            'ABA',
            'BCB',
            'ADA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:glass_panes',
            C: 'minecraft:lava_bucket',
            D: 'minecraft:hopper'
        }
    )
    event.shaped(
        Item.of('easy_villagers:farmer', 1),
        [
            'ABA',
            'BCB',
            'ADA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:glass_panes',
            C: 'minecraft:dirt',
            D: 'minecraft:hopper'
        }
    )
    event.shaped(
        Item.of('easy_villagers:breeder', 1),
        [
            'ABA',
            'BCB',
            'ADA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#c:glass_panes',
            C: '#minecraft:beds',
            D: 'minecraft:hopper'
        }
    )
    //item recipes
    event.shaped(
        Item.of('oritech:magnetic_coil', 1),
        [
            'AAA',
            'BBB',
            'AAA'
        ],
        {
            A: 'ftbmaterials:nickel_wire',
            B: 'kubejs:rolled_steel_rod',
        }
    )
    event.shaped(
        Item.of('minecraft:flint', 1),
        [
            'A',
            'A'
        ],
        {
            A: 'minecraft:gravel'
        }
    )
    // use custom(); tag inputs via .mixing() get amount:1000 and are read as fluids
    event.custom({
        type: 'create:mixing',
        ingredients: [
            { tag: 'c:dusts/iron' },
            { tag: 'c:dusts/copper' },
            { tag: 'c:dusts/cinnabar' },
            { tag: 'c:dusts/cinnabar' }
        ],
        results: [
            { id: 'minecraft:redstone' }
        ]
    })
    event.shapeless(
        Item.of('mekanism:dust_coal', 1), // arg 1: output
        [
          'minecraft:coal',
          '#alltheores:ore_hammers'	       // arg 2: the array of inputs
        ]
      )
    //alloy smalting
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { item: 'minecraft:andesite' },
                count: 2
            },
            {
                ingredient: { tag: 'c:nuggets/zinc' },
                count: 2
            }
        ],
        result: {
            id: 'create:andesite_alloy',
            count: 1
        },
        smeltingTime: 250,
        fuelPerTick: 5,
        requiredTier: 1
    })
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { tag: 'c:ingots/zinc' },
                count: 1
            },
            {
                ingredient: { item: 'minecraft:copper_ingot' },
                count: 1
            }
        ],
        result: {
            id: 'create:brass_ingot',
            count: 1
        },
        smeltingTime: 400,
        fuelPerTick: 3,
        requiredTier: 1
    })
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { tag: 'c:raw_materials/osmium' },
                count: 1
            }
        ],
        result: {
            id: 'mekanism:ingot_osmium',
            count: 1
        },
        smeltingTime: 500,
        fuelPerTick: 3,
        requiredTier: 1
    })
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { tag: 'c:raw_materials/osmium' },
                count: 1
            },
            {
                ingredient: { tag: 'c:raw_materials/osmium' },
                count: 1
            }
        ],
        result: {
            id: 'mekanism:ingot_osmium',
            count: 2
        },
        smeltingTime: 500,
        fuelPerTick: 3,
        requiredTier: 1
    })
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { tag: 'c:dusts/osmium' },
                count: 1
            }
        ],
        result: {
            id: 'mekanism:ingot_osmium',
            count: 1
        },
        smeltingTime: 500,
        fuelPerTick: 3,
        requiredTier: 1
    })
    event.custom({
        type: 'alloy_smelter:smelting',
        ingredients: [
            {
                ingredient: { tag: 'c:dusts/osmium' },
                count: 1
            },
            {
                ingredient: { tag: 'c:dusts/osmium' },
                count: 1
            }
        ],
        result: {
            id: 'mekanism:ingot_osmium',
            count: 2
        },
        smeltingTime: 500,
        fuelPerTick: 3,
        requiredTier: 1
    })
    // metal smelting
    event.blasting('alltheores:steel_ingot' , '#c:dusts/steel').cookingTime(400).xp(1.5)
    event.blasting('minecraft:iron_ingot' , '#c:dusts/iron').cookingTime(200).xp(1.5)
    event.blasting('minecraft:iron_ingot' , 'minecraft:raw_iron').cookingTime(200).xp(1.5)
    event.blasting('mekanism:ingot_osmium' , '#c:dusts/osmium').cookingTime(600).xp(1.5)
    event.blasting('mekanism:ingot_osmium' , '#c:raw_materials/osmium').cookingTime(600).xp(1.5)
    //crushing wheels — use custom(); tag inputs via .crushing() get amount:1000 and are read as fluid
    event.custom({
        type: 'create:crushing',
        ingredients: [
            { tag: 'c:clumps/iron' }
        ],
        results: [
            { id: 'create:crushed_raw_iron', count: 2 },
            { id: 'create:crushed_raw_iron', chance: 0.5 }
        ],
        processing_time: 500
    })
    //mekanism recipes
    event.shaped(
        Item.of('mekanism:metallurgic_infuser', 1),
        [
            'ABA',
            'CDC',
            'ABA'
        ],
        {
            A: '#c:ingots/steel',
            B: 'minecraft:furnace',
            C: 'minecraft:redstone',
            D: '#c:ingots/osmium'
        }
        
    )
    event.shaped(
        Item.of('mekanism:crusher', 1),
        [
            'ABA',
            'CDC',
            'ABA'
        ],
        {
            A: '#c:ingots/steel',
            B: 'mekanism:basic_control_circuit',
            C: 'minecraft:lava_bucket',
            D: 'mekanism:steel_casing'
        }
        
    )
    event.shaped(
        Item.of('mekanism:steel_casing', 1),
        [
            'ABA',
            'BCB',
            'ABA'
        ],
        {
            A: '#c:ingots/steel',
            B: '#chipped:iron_bars',
            C: '#c:ingots/osmium'
        }
    )
    event.shaped(
        Item.of('mekanismgenerators:heat_generator', 1),
        [
            'AAA',
            'DED',
            'BCB'
        ],
        {
            A: '#c:plates/iron',
            B: '#c:ingots/brass',
            C: 'minecraft:furnace',
            D: 'create:andesite_casing',
            E: '#c:ingots/osmium'
        }     
    )
    event.shaped(
        Item.of('mekanismgenerators:wind_generator', 1),
        [
            'BAB',
            ' C ',
            'DBD'
        ],
        {
            A: 'create:propeller',
            B: '#c:ingots/osmium',
            C: 'mekanism:alloy_infused',
            D: 'mekanism:energy_tablet'
        }     
    )
    //CAA rolling machine recipes
    event.custom({
        type: "createaddition:rolling",
        ingredients: [
            { tag: "c:ingots/iron" }
        ],
        results: [
            { id: "kubejs:rolled_iron_rod", count: 3 }
        ]
    })
    event.custom({
        type: "createaddition:rolling",
        ingredients: [
            { tag: "c:plates/nickel" }
        ],
        results: [
            { id: "ftbmaterials:nickel_wire", count: 9 }
        ]
    })
    //mechanical crafting recipes
    event.recipes.create.mechanical_crafting('oritech:cooler_block', [
        'CC B',
        'CCEB',
        'DDDB',
        'AAAA'
      ], 
      {
        A: '#c:ingots/steel',
        B: '#c:ingots/brass',
        C: '#c:glass_blocks',
        D: 'minecraft:ice',
        E: 'oritech:motor'
      })
    //sequenced assembly for create recipes
    event.recipes.create.sequenced_assembly(
        // Outputs:
        [
          CreateItem.of('alltheores:iron_plate', 1)
        ],
        // Input:
        'minecraft:iron_ingot', 
        // Sequence:
        [
            event.recipes.create.pressing('create:iron_sheet', 'minecraft:iron_ingot')
        ]
      )
      .transitionalItem('minecraft:iron_ingot')
      .loops(5)
    event.recipes.create.sequenced_assembly(
        // Outputs:
        [
          CreateItem.of('alltheores:nickel_plate', 1)
        ],
        // Input:
        'alltheores:nickel_ingot', 
        // Sequence:
        [
            event.recipes.create.pressing('gemsrealm:c/alltheores/nickel_sheet', 'alltheores:nickel_ingot')
        ]
      )
      .transitionalItem('alltheores:nickel_ingot')
      .loops(3)
})

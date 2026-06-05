// Visit the wiki for more info - https://kubejs.com/
console.info('Hello, World! (Loaded startup example script)')

StartupEvents.registry('item', event => {
    // The texture for this item has to be placed in kubejs/assets/kubejs/textures/item/test_item.png
    // If you want a custom item model, you can create one in Blockbench and put it in kubejs/assets/kubejs/models/item/test_item.json
    //other mod compatibility items
    event.create('thelxium_dust').texture('kubejs:item/thelxium_dust')
    event.create('thelxium_shard').texture('kubejs:item/thelxium_shard')
    event.create('thelxium_crystal').texture('kubejs:item/thelxium_crystal')
    event.create('thelxium_ingot').texture('kubejs:item/thelxium_ingot')
    event.create('thelxium_dust_dirty').texture('kubejs:item/thelxium_dust_dirty')

    event.create('galibium_dust').texture('kubejs:item/galibium_dust')
    event.create('galibium_shard').texture('kubejs:item/galibium_shard')
    event.create('galibium_crystal').texture('kubejs:item/galibium_crystal')
    event.create('galibium_dust_dirty').texture('kubejs:item/galibium_dust_dirty')

    event.create('palestium_dust').texture('kubejs:item/palestium_dust')
    event.create('palestium_shard').texture('kubejs:item/palestium_shard')
    event.create('palestium_crystal').texture('kubejs:item/palestium_crystal')
    event.create('palestium_dust_dirty').texture('kubejs:item/palestium_dust_dirty')

    //differing quality items
    event.create('rolled_steel_rod').texture('kubejs:item/rolled_steel_rod')
    event.create('rolled_iron_rod').texture('kubejs:item/rolled_iron_rod')
    event.create('rolled_osmium_rod').texture('kubejs:item/rolled_osmium_rod')
    event.create('rolled_constantan_rod').texture('kubejs:item/rolled_constantan_rod')
    event.create('rolled_tin_rod').texture('kubejs:item/rolled_tin_rod')
    event.create('rolled_bronze_rod').texture('kubejs:item/rolled_bronze_rod')
    event.create('rolled_electrum_rod').texture('kubejs:item/rolled_electrum_rod')
    event.create('rolled_sapphire_rod').texture('kubejs:item/rolled_sapphire_rod')
    event.create('rolled_nickel_rod').texture('kubejs:item/rolled_nickel_rod')
})

StartupEvents.registry('block', event => {
    event.create('unbreakable_quartz')
    .displayName('Block of Quartz')
    .soundType('stone')
    .unbreakable()
    .tagBlock('pack:unbreakable')
    //.textureAll("minecraft:block/block_of_quartz")
})

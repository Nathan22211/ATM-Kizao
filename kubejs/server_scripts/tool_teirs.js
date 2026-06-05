ServerEvents.tags('block', event => {
    /**
     * Block Tiers are represented via tags, so you can use the default kubejs tag event here.
     * This registers the 'example_mod:example_block' to the diamond tier
     */
    event.add('tooltiers:requires/stone', 'custommachinery:custom_machine_block')
    event.add('tooltiers:requires/stone', 'cobblestoney:granite_pink')
    event.add('tooltiers:requires/stone', 'cobblestoney:granite_cobbled')
  })
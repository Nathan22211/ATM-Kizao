// Modpack advancement system — strips mod advancements and registers custom progression.
// Regenerate strip list after mod changes: python3 kubejs/scripts/generate_advancement_strips.py

const STRIPPED_ADVANCEMENT = {
  criteria: {
    kubejs_stripped: {
      trigger: 'minecraft:impossible'
    }
  },
  requirements: [['kubejs_stripped']]
}

ServerEvents.generateData('last', event => {
  MOD_ADVANCEMENTS_TO_STRIP.forEach(id => {
    let split = id.indexOf(':')
    let namespace = id.substring(0, split)
    let path = id.substring(split + 1)
    event.json(`${namespace}:advancement/${path}.json`, STRIPPED_ADVANCEMENT)
  })
})

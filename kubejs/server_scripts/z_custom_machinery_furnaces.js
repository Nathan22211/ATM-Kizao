// Custom Machinery cooking machines — specialized by recipe type.
// Loads after main.js (z_ prefix). Rhino does not support JS regex literals.

const FUEL_OVEN = 'custommachinery:fuel_furnace'
const ELECTRIC_FURNACE = 'custommachinery:electric_furnace'
const ELECTRIC_BLAST_FURNACE = 'custommachinery:electric_blast_furnace'
const ELECTRIC_OVEN = 'custommachinery:electric_oven'
const ELECTRIC_BRICK_FURNACE = 'custommachinery:electric_brick_furnace'
const ELECTRIC_BRICK_BLAST_FURNACE = 'custommachinery:electric_brick_blast_furnace'
const ELECTRIC_KILN = 'custommachinery:electric_kiln'

const SMOKER_TICKS = 100
const OVEN_TIME_MULT = 2

const FE_PER_TICK_SMELT = 20
const FE_PER_TICK_BLAST = 40
const FE_PER_TICK_OVEN = 10
const FE_PER_TICK_BRICK_FOOD = 10
const FE_PER_TICK_BAKE = 20

// Blasting outputs reserved for vanilla/electric blast (not brick blast tier).
const VANILLA_ONLY_BLAST_OUTPUTS = ['mekanism:ingot_osmium', 'alltheores:iridium_ingot']

const MACHINE_LIST = [
  {
    machineId: FUEL_OVEN,
    sources: [
      { recipeType: 'minecraft:smoking', idPrefix: 'fo_mc', fuel: true, foodOnly: true, timeMult: OVEN_TIME_MULT }
    ]
  },
  {
    machineId: ELECTRIC_OVEN,
    sources: [
      { recipeType: 'minecraft:smoking', idPrefix: 'eo_mc', fe: FE_PER_TICK_OVEN, foodOnly: true, timeMult: OVEN_TIME_MULT }
    ]
  },
  {
    machineId: ELECTRIC_FURNACE,
    sources: [{ recipeType: 'minecraft:smelting', idPrefix: 'ef_mc', fe: FE_PER_TICK_SMELT, excludeFood: true }]
  },
  {
    machineId: ELECTRIC_BLAST_FURNACE,
    sources: [{ recipeType: 'minecraft:blasting', idPrefix: 'eb_mc', fe: FE_PER_TICK_BLAST }]
  },
  {
    machineId: ELECTRIC_KILN,
    sources: [{ recipeType: 'clayworks:baking', idPrefix: 'ek_cw', fe: FE_PER_TICK_BAKE }]
  }
]

function toInt(value, fallback) {
  if (value == null) return fallback
  if (typeof value === 'number') {
    if (isNaN(value)) return fallback
    return Math.floor(value)
  }
  try {
    if (value.intValue) {
      let n = value.intValue()
      if (!isNaN(n)) return Math.floor(n)
    }
  } catch (e) {}
  try {
    if (value.getAsInt) {
      let n = value.getAsInt()
      if (!isNaN(n)) return Math.floor(n)
    }
  } catch (e) {}
  try {
    let n = Number(String(value))
    if (!isNaN(n)) return Math.floor(n)
  } catch (e) {}
  return fallback
}

function isBadId(id) {
  if (id == null) return true
  id = String(id)
  if (id.indexOf(':') < 0) return true
  if (id.indexOf('deleted_mod_element') >= 0) return true
  return false
}

function itemExists(id) {
  if (isBadId(id)) return false
  try {
    let stack = Item.of(id)
    if (stack == null || stack.isEmpty()) return false
    if (String(stack.id) === 'minecraft:air') return false
    return true
  } catch (e) {
    return false
  }
}

function itemIdFromRequireString(str) {
  if (str == null) return null
  str = String(str).trim()
  if (str.length === 0) return null
  if (str.charAt(0) === '#') return null
  let parts = str.split(' ')
  return parts[parts.length - 1]
}

function outputItemId(output) {
  if (output == null) return null
  if (typeof output === 'string') return itemIdFromRequireString(output)
  try {
    return String(output.id)
  } catch (e) {
    return null
  }
}

function isValidInput(input) {
  if (input == null) return false
  if (typeof input === 'string') {
    if (input.indexOf('deleted_mod_element') >= 0) return false
    if (input.indexOf('#') >= 0) return true
    return itemExists(itemIdFromRequireString(input))
  }
  try {
    if (String(input).indexOf('deleted_mod_element') >= 0) return false
  } catch (e) {}
  return true
}

function isValidOutput(output) {
  if (output == null) return false
  if (typeof output === 'string') {
    if (output.indexOf('deleted_mod_element') >= 0) return false
    return itemExists(itemIdFromRequireString(output))
  }
  try {
    if (output.isEmpty()) return false
    return itemExists(String(output.id))
  } catch (e) {
    return false
  }
}

function isFoodItem(id) {
  if (isBadId(id)) return false
  try {
    let stack = Item.of(id)
    if (stack == null || stack.isEmpty()) return false
    try {
      if (stack.isEdible()) return true
    } catch (e1) {}
    try {
      if (stack.getFoodProperties(null) != null) return true
    } catch (e2) {}
    try {
      if (stack.getFoodProperties() != null) return true
    } catch (e3) {}
  } catch (e) {}
  return false
}

function ingredientIsFood(ingredient) {
  if (ingredient == null) return false
  let str = String(ingredient).trim().toLowerCase()
  if (str.length === 0) return false
  if (str.charAt(0) === '#') {
    if (str.indexOf('food') >= 0) return true
    if (str === '#minecraft:foods' || str === '#c:foods') return true
    return false
  }
  return isFoodItem(itemIdFromRequireString(ingredient))
}

function isFoodCooking(data) {
  if (data == null) return false
  return ingredientIsFood(data.input) || ingredientIsFood(data.output)
}

function isVanillaOnlyBlastOutput(data) {
  let outId = outputItemId(data.output)
  if (outId == null) return false
  for (let i = 0; i < VANILLA_ONLY_BLAST_OUTPUTS.length; i++) {
    if (outId === VANILLA_ONLY_BLAST_OUTPUTS[i]) return true
  }
  return false
}

function cmInputString(recipe, data) {
  if (data.input != null && typeof data.input === 'string') return data.input
  let ing = ingredientFromRecipe(recipe)
  if (ing == null) return null
  if (ing.tag) return '#' + ing.tag
  if (ing.item) return ing.item
  return null
}

function recipeUsesDeletedElement(recipe) {
  let json = recipe.json
  if (json == null || !json.get) return false
  if (!json.has('ingredient') && !json.has('result')) return false

  try {
    if (json.has('ingredient')) {
      let el = json.get('ingredient')
      if (el.getAsString && el.getAsString().indexOf('deleted_mod_element') >= 0) return true
      if (el.isJsonObject && el.isJsonObject()) {
        let obj = el.getAsJsonObject()
        if (obj.has('item') && obj.get('item').getAsString().indexOf('deleted_mod_element') >= 0) return true
        if (obj.has('id') && obj.get('id').getAsString().indexOf('deleted_mod_element') >= 0) return true
      }
    }
    if (json.has('result')) {
      let el = json.get('result')
      if (el.getAsString && el.getAsString().indexOf('deleted_mod_element') >= 0) return true
      if (el.isJsonObject && el.isJsonObject()) {
        let obj = el.getAsJsonObject()
        if (obj.has('id') && obj.get('id').getAsString().indexOf('deleted_mod_element') >= 0) return true
        if (obj.has('item') && obj.get('item').getAsString().indexOf('deleted_mod_element') >= 0) return true
      }
    }
  } catch (e) {}

  return false
}

function getRecipeExperience(recipe) {
  try {
    let json = recipe.json
    if (json != null && json.get && json.has('experience')) {
      return json.get('experience').getAsFloat()
    }
  } catch (e) {}
  return 0.35
}

function safeRecipeId(recipe) {
  let id = String(recipe.getId())
  let out = ''
  for (let i = 0; i < id.length; i++) {
    let c = id.charAt(i)
    if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9') || c === '_') {
      out += c
    } else {
      out += '_'
    }
  }
  return out
}

function stripHash(tag) {
  if (!tag) return tag
  tag = String(tag)
  if (tag.length > 0 && tag.charAt(0) === '#') return tag.substring(1)
  return tag
}

function parseJsonElement(el) {
  if (el == null || (el.isJsonNull && el.isJsonNull())) return null

  if (el.getAsString) {
    try {
      return { item: el.getAsString(), count: 1 }
    } catch (e) {}
  }

  if (el.isJsonArray && el.isJsonArray()) {
    if (el.size() == 0) return null
    return parseJsonElement(el.get(0))
  }

  if (el.isJsonObject && el.isJsonObject()) {
    let obj = el.getAsJsonObject()
    if (obj.has('tag')) {
      let count = 1
      if (obj.has('count')) count = obj.get('count').getAsInt()
      return { tag: stripHash(obj.get('tag').getAsString()), count: count }
    }
    if (obj.has('item')) {
      let count = 1
      if (obj.has('count')) count = obj.get('count').getAsInt()
      return { item: obj.get('item').getAsString(), count: count }
    }
    if (obj.has('id')) {
      let count = 1
      if (obj.has('count')) count = obj.get('count').getAsInt()
      return { item: obj.get('id').getAsString(), count: count }
    }
  }

  return null
}

function cmIngredientToString(ing) {
  if (!ing) return null
  if (ing.tag) {
    let tag = '#' + stripHash(ing.tag)
    return ing.count > 1 ? (ing.count + 'x ' + tag) : tag
  }
  if (ing.item) {
    return ing.count > 1 ? (ing.count + 'x ' + ing.item) : ing.item
  }
  return null
}

function cookingData(recipe) {
  let time = 200
  let input = null
  let output = null

  try {
    input = recipe.get('ingredient')
  } catch (e) {}

  try {
    output = recipe.get('result')
  } catch (e) {}

  try {
    let t = recipe.get('cookingtime')
    if (t != null) time = toInt(t, time)
  } catch (e) {}

  try {
    let t = recipe.get('cookingTime')
    if (t != null) time = toInt(t, time)
  } catch (e) {}

  if (output != null) {
    try {
      if (output.isEmpty()) output = null
    } catch (e) {}
  }

  if (input == null || output == null) {
    let json = recipe.json
    if (json != null && json.get) {
      if (input == null && json.has('ingredient')) {
        let parsed = parseJsonElement(json.get('ingredient'))
        input = cmIngredientToString(parsed)
      }
      if (output == null && json.has('result')) {
        let parsed = parseJsonElement(json.get('result'))
        if (parsed && parsed.item) {
          output = parsed.count > 1 ? (parsed.count + 'x ' + parsed.item) : parsed.item
        }
      }
      if (json.has('cookingtime')) time = json.get('cookingtime').getAsInt()
      else if (json.has('cookingTime')) time = json.get('cookingTime').getAsInt()
    }
  }

  if (input == null || output == null) return null
  if (!isValidInput(input) || !isValidOutput(output)) return null

  time = toInt(time, 200)
  if (time < 1) time = 1

  return { input: input, output: output, time: time }
}

function applyCookingMods(data, source) {
  if (source.cookingTicks != null) {
    data.time = toInt(source.cookingTicks, SMOKER_TICKS)
  } else if (source.timeMult != null) {
    let base = toInt(data.time, SMOKER_TICKS)
    if (base < 1) base = SMOKER_TICKS
    data.time = Math.floor(base * source.timeMult)
  }
  data.time = toInt(data.time, SMOKER_TICKS)
  if (data.time < 1) data.time = 1
}

function addFuelRecipe(event, machineId, idPrefix, recipe, data) {
  event.recipes.custommachinery
    .custom_machine(machineId, data.time)
    .id('pack/cm/' + idPrefix + '/' + safeRecipeId(recipe))
    .requireItem(data.input, 'input')
    .requireFuel(1)
    .produceItem(data.output, 'output')
}

function addElectricRecipe(event, machineId, idPrefix, recipe, data, fePerTick) {
  event.recipes.custommachinery
    .custom_machine(machineId, data.time)
    .id('pack/cm/' + idPrefix + '/' + safeRecipeId(recipe))
    .requireItem(data.input, 'input')
    .requireEnergyPerTick(fePerTick)
    .produceItem(data.output, 'output')
}

function recipeHasMultiIngredient(recipe) {
  let json = recipe.json
  if (json == null || !json.get || !json.has('ingredient')) return false
  try {
    let el = json.get('ingredient')
    if (el.isJsonArray && el.isJsonArray()) return true
  } catch (e) {}
  return false
}

function ingredientForCustom(input) {
  if (input == null) return null
  let str = String(input).trim()
  if (str.length === 0) return null
  if (str.charAt(0) === '#') {
    return { tag: stripHash(str) }
  }
  let id = itemIdFromRequireString(str)
  if (isBadId(id)) return null
  return { item: id }
}

function ingredientFromRecipe(recipe) {
  let json = recipe.json
  if (json != null && json.get && json.has('ingredient')) {
    try {
      let el = json.get('ingredient')
      if (el.isJsonArray && el.isJsonArray()) return null
      let parsed = parseJsonElement(el)
      if (parsed != null) {
        if (parsed.tag) return { tag: parsed.tag }
        if (parsed.item) return { item: parsed.item }
      }
    } catch (e) {}
  }
  let data = cookingData(recipe)
  if (data == null) return null
  return ingredientForCustom(data.input)
}

function resultForCustom(data) {
  let id = outputItemId(data.output)
  if (id == null) return null
  let count = 1
  let str = String(data.output).trim()
  if (str.indexOf('x ') > 0) {
    let parts = str.split(' ')
    count = toInt(parts[0].replace('x', ''), 1)
  }
  if (count < 1) count = 1
  return { id: id, count: count }
}

function addCookingRecipe(event, recipeType, recipeId, recipe, data, ticks, xp) {
  let ingredient = ingredientFromRecipe(recipe)
  let result = resultForCustom(data)
  if (ingredient == null || result == null) return false
  event.remove({ id: recipeId })
  event.custom({
    type: recipeType,
    cookingtime: ticks,
    experience: xp,
    ingredient: ingredient,
    result: result
  }).id(recipeId)
  return true
}

// Copy cooking recipes between types (brick furnace has almost no datapack smelting recipes).
function syncCookingRecipes(event, fromType, toType, opts, counts) {
  event.forEachRecipe({ type: fromType }, function (recipe) {
    try {
      if (recipeUsesDeletedElement(recipe)) return
      if (recipeHasMultiIngredient(recipe)) return

      let data = cookingData(recipe)
      if (data == null) return

      if (opts.foodOnly && !isFoodCooking(data)) return
      if (opts.excludeFood && isFoodCooking(data)) return
      if (opts.skipVanillaOnlyBlast && isVanillaOnlyBlastOutput(data)) return

      let ticks = opts.ticks != null ? opts.ticks : data.time
      ticks = toInt(ticks, SMOKER_TICKS)
      if (ticks < 1) ticks = SMOKER_TICKS

      let rid = 'pack/brick_sync/' + opts.idPrefix + '/' + safeRecipeId(recipe)
      if (addCookingRecipe(event, toType, rid, recipe, data, ticks, getRecipeExperience(recipe))) {
        counts.synced++
        if (opts.electricMachine != null && opts.electricIdPrefix != null) {
          let input = cmInputString(recipe, data)
          if (input != null) {
            let cmData = { input: input, output: data.output, time: ticks }
            try {
              addElectricRecipe(event, opts.electricMachine, opts.electricIdPrefix, recipe, cmData, opts.electricFe)
              if (counts.electricSynced == null) counts.electricSynced = 0
              counts.electricSynced++
            } catch (e) {
              console.warn('[Pack] CM electric mirror failed for ' + recipe.getId() + ': ' + e)
            }
          }
        }
      }
    } catch (e) {
      counts.syncErrors++
      console.warn('[Pack] sync ' + fromType + ' -> ' + toType + ' failed for ' + recipe.getId() + ': ' + e)
    }
  })
}

function stripBrickFurnaceSmelting(event, counts) {
  event.forEachRecipe({ type: 'brickfurnace:smelting' }, function (recipe) {
    try {
      let data = cookingData(recipe)
      if (data == null || !isFoodCooking(data)) {
        event.remove({ id: recipe.getId() })
        counts.removedBrickNonFood++
      }
    } catch (e) {
      event.remove({ id: recipe.getId() })
      counts.removedBrickNonFood++
    }
  })
}

// Outputs that must stay on vanilla blast only (after brick sync runs in z_custom).
function applyBrickBlastTierExclusions(event) {
  event.remove({ output: 'mekanism:ingot_osmium', type: 'brickfurnace:blasting' })
  event.remove({ output: 'alltheores:iridium_ingot', type: 'brickfurnace:blasting' })
}

function setupBrickFurnaceRecipes(event, counts) {
  stripBrickFurnaceSmelting(event, counts)
  syncCookingRecipes(
    event,
    'minecraft:smoking',
    'brickfurnace:smelting',
    {
      foodOnly: true,
      ticks: SMOKER_TICKS,
      idPrefix: 'food',
      electricMachine: ELECTRIC_BRICK_FURNACE,
      electricIdPrefix: 'ebf_brick',
      electricFe: FE_PER_TICK_BRICK_FOOD
    },
    counts
  )
  syncCookingRecipes(
    event,
    'minecraft:blasting',
    'brickfurnace:blasting',
    {
      foodOnly: false,
      idPrefix: 'blast',
      skipVanillaOnlyBlast: true,
      electricMachine: ELECTRIC_BRICK_BLAST_FURNACE,
      electricIdPrefix: 'ebb_brick',
      electricFe: FE_PER_TICK_BLAST
    },
    counts
  )
  syncCookingRecipes(
    event,
    'minecraft:smoking',
    'brickfurnace:smoking',
    { foodOnly: false, idPrefix: 'smoke' },
    counts
  )
  applyBrickBlastTierExclusions(event)
}

function mirrorRecipes(event, machineId, source, counts) {
  event.forEachRecipe({ type: source.recipeType }, function (recipe) {
    try {
      if (recipeUsesDeletedElement(recipe)) {
        event.remove({ id: recipe.getId() })
        counts.removedBroken++
        return
      }

      let data = cookingData(recipe)
      if (!data) {
        counts.skipped++
        return
      }

      if (source.excludeFood && isFoodCooking(data)) {
        event.remove({ id: recipe.getId() })
        counts.removedFood++
        return
      }

      if (source.foodOnly && !isFoodCooking(data)) {
        counts.skipped++
        return
      }

      applyCookingMods(data, source)

      if (isNaN(data.time) || data.time < 1) {
        counts.skipped++
        return
      }

      if (source.fuel) {
        addFuelRecipe(event, machineId, source.idPrefix, recipe, data)
      } else {
        addElectricRecipe(event, machineId, source.idPrefix, recipe, data, source.fe)
      }

      counts.added++
    } catch (e) {
      counts.skipped++
      console.warn('[Pack] Skipped ' + source.recipeType + ' ' + recipe.getId() + ' for ' + machineId + ': ' + e)
    }
  })
}

function cmItem(machineId) {
  return 'custommachinery:custom_machine_item[custommachinery:machine="' + machineId + '"]'
}

ServerEvents.recipes(function (event) {
  let totals = {
    added: 0,
    skipped: 0,
    removedBroken: 0,
    removedFood: 0,
    removedBrickNonFood: 0,
    synced: 0,
    syncErrors: 0,
    electricSynced: 0
  }
  let perMachine = {}

  event.remove({ id: 'warden_items:wardenite_ore_smelting' })

  setupBrickFurnaceRecipes(event, totals)

  for (let m = 0; m < MACHINE_LIST.length; m++) {
    let entry = MACHINE_LIST[m]
    let machineId = entry.machineId
    perMachine[machineId] = { added: 0, skipped: 0, removedBroken: 0, removedFood: 0 }
    let sources = entry.sources
    for (let i = 0; i < sources.length; i++) {
      mirrorRecipes(event, machineId, sources[i], perMachine[machineId])
    }
    totals.added += perMachine[machineId].added
    totals.skipped += perMachine[machineId].skipped
    totals.removedBroken += perMachine[machineId].removedBroken
    totals.removedFood += perMachine[machineId].removedFood
  }

  let fuelOven = cmItem(FUEL_OVEN)
  let electricOven = cmItem(ELECTRIC_OVEN)
  let electricBrick = cmItem(ELECTRIC_BRICK_FURNACE)
  let electricFurnace = cmItem(ELECTRIC_FURNACE)
  let electricBrickBlast = cmItem(ELECTRIC_BRICK_BLAST_FURNACE)
  let electricBlast = cmItem(ELECTRIC_BLAST_FURNACE)
  let electricKiln = cmItem(ELECTRIC_KILN)

  event.shaped(fuelOven, ['AAA', 'A A', 'ABA'], {
    A: 'minecraft:cobblestone',
    B: '#minecraft:logs_that_burn'
  })

  event.shaped(electricOven, ['RGR', 'GOG', 'RGR'], {
    O: fuelOven,
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  event.shaped(electricBrick, ['RGR', 'GBG', 'RGR'], {
    B: 'brickfurnace:brick_furnace',
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  event.shaped(electricFurnace, ['RGR', 'GFG', 'RGR'], {
    F: 'minecraft:furnace',
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  event.shaped(electricBrickBlast, ['RGR', 'GBG', 'RGR'], {
    B: 'brickfurnace:brick_blast_furnace',
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  event.shaped(electricBlast, ['RGR', 'GBG', 'RGR'], {
    B: 'minecraft:blast_furnace',
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  event.shaped(electricKiln, ['RGR', 'GKG', 'RGR'], {
    K: 'clayworks:kiln',
    G: '#c:ingots/steel',
    R: 'minecraft:redstone'
  })

  console.info(
    '[Pack] CM cooking: ' +
      totals.added +
      ' recipes, brick smelting non-food removed ' +
      totals.removedBrickNonFood +
      ', brick recipes synced ' +
      totals.synced +
      ', CM electric from brick sync ' +
      totals.electricSynced +
      ', food removed from furnaces ' +
      totals.removedFood
  )
  for (let machineId in perMachine) {
    let c = perMachine[machineId]
    console.info('[Pack]   ' + machineId + ': ' + c.added)
  }
})

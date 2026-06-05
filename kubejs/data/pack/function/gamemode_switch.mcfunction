execute at @e[type=minecraft:marker,tag=gm_switch_a] run gamemode adventure @a[limit=1,distance=..2,tag=!gm_ad,gamemode=!creative]
execute at @e[type=minecraft:marker,tag=gm_switch_a] run tag @a[limit=1,distance=..2,tag=!gm_ad,gamemode=!creative] add gm_ad
execute at @e[type=minecraft:marker,tag=gm_switch_a] run tag @a[limit=1,distance=..2,tag=!gm_ad,gamemode=!creative] remove gm_s
execute at @e[type=minecraft:marker,tag=gm_switch_s] run gamemode survival @a[limit=1,distance=..2,tag=gm_ad,gamemode=!creative]
execute at @e[type=minecraft:marker,tag=gm_switch_s] run tag @a[limit=1,distance=..2,tag=gm_ad,gamemode=!creative] add gm_s
execute at @e[type=minecraft:marker,tag=gm_switch_s] run tag @a[limit=1,distance=..2,tag=gm_ad,gamemode=!creative] remove gm_ad

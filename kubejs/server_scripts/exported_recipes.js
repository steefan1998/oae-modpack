ServerEvents.recipes(event => {

    event.shaped(
            Item.of('mekanism:atomic_disassembler'),
            [
                    'ABA',
                    'ACA',
                    ' D '
            ],
            {
                    C: 'mekanism:alloy_atomic',
                    A: 'mekanism:alloy_reinforced',
                    D: 'mekanism:ingot_refined_obsidian',
                    B: 'allthemodium:allthemodium_pickaxe'
            }
    )
    event.shaped(
            Item.of('lootbundles:loot_bundle'),
            [
                    'ABA',
                    'BCB',
                    'ABA'
            ],
            {
                    C: 'minecraft:leather',
                    A: 'minecraft:netherite_block',
                    B: 'minecraft:netherite_ingot'
            }
    )
    event.shaped(
            Item.of('lootbundles:fragment'),
            [
                    'ABA',
                    'BCB',
                    'ABA'
            ],
            {
                    A: 'minecraft:netherite_ingot',
                    C: 'silentgear:leather_scrap',
                    B: 'immersiveengineering:nugget_netherite'
            }
    )
});

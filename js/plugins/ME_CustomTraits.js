/*:
 * @target MZ
 * @plugindesc Custom Traits 0.9.0 - Customize actor- and class-traits in-game
 * @author Jolla
 * @url https://rpgmakerforum.de
 * @help
 * 
 * ============================================================================
 * Version
 * 0.9.0 - 29.08.24 First release
 * ============================================================================
 *
 * NOTICE>>> Please check and test this plugin before you use it in your 
 *           project. I will try to make sure everything works but can't 
 *           gurantee anything. So... handle with care! And at your own risk!
 * 
 * Use the plugin-commands in events to add or remove traits from actors or 
 * classes at any point you want. Normally you can't make changes to 
 * those traits mid-game.
 * 
 * There are two options:
 * * Character Trait: Add individual traits to a character. 
 * * Class Trait: Add individual traits to a class. Those will affect every 
 *   character that got assigned that class.
 * 
 * The parameters: 
 * These are the same for all commands, so a general explanation:
 * 
 * - actorID/classID
 *      - The ID of the character/class in the database
 * - traitCode
 *      - The code of the trait to be added (selectable via dropdown)
 * - dataID
 *      - This is the element that would appear in the dropdown if you 
 *        selected it in the editor (from 1-n from top to bottom)
 *      - But sometimes also starts counting from 0. Changing MaxHP
 *        would be dataID 0
 *      - Example: The trait “Equip Weapon Whip” allows the character to 
 *        equip whips. The weapon type whip is by default the fifth element 
 *        (great movie btw) in the dropdown when you add it to the class in 
 *        the database via the editor. The dataID for whips is therefore 5.
 * - value
 *      - For many traits, an additional value is required (e.g., for 
 *        resistances, etc.). This would then be entered here. 
 *        For traits that do not require a value, simply ignore this value.
 *      - Value has always 2 decimals. 100% = 1.00, 50% = 0.50 and so on.
 * 
 * To remove a trait from an actor or a class you have to use the 
 * RemoveActorTrait/RemoveClassTrait commands with the exact values you used 
 * to add the trait. 
 * 
 * ## The commands:
 * 
 * AddActorTrait - Adds a trait to a character according to the values 
 * RemoveActorTrait - Removes traits that contain the specified values 
 * AddClassTrait - Adds a trait to a class 
 * RemoveClassTrait - Removes a trait from a class with the given values
 *
 * @command AddClassTrait
 * @text AddClassTrait
 * @desc Adds a trait to a class
 *
 * @arg classID
 * @text Class
 * @desc Which class yout want to add this trait to?
 * @type class
 * @default 1
 * 
 * @arg traitCode
 * @text traitCode
 * @desc Which trait-code do you want to add?
 * @type select
 * @default Element Rate
 * 
 * @option Element Rate
 * @value 11
 * @option Debuff Rate
 * @value 12
 * @option State Rate
 * @value 13
 * @option State Resist
 * @value 14
 * @option Parameter
 * @value 21
 * @option X-Parameter
 * @value 22
 * @option S-Parameter
 * @value 23
 * @option Attack Element
 * @value 31
 * @option Attack State
 * @value 32
 * @option Attack Speed
 * @value 33
 * @option Attack Times+
 * @value 34
 * @option Attack Skill
 * @value 35
 * @option Add Skill Type
 * @value 41
 * @option Seal Skill Type
 * @value 42
 * @option Add Skill
 * @value 43
 * @option Seal Skill
 * @value 44
 * @option Equip Weapon
 * @value 51
 * @option Equip Armor
 * @value 52
 * @option Lock Equip
 * @value 53
 * @option Seal Equip
 * @value 54
 * @option Slot Type
 * @value 55
 * @option Action Times+
 * @value 61
 * @option Special Flag
 * @value 62
 * @option Collapse Effect
 * @value 63
 * @option Party Ability
 * @value 64
 * 
 * @arg dataID
 * @text Data ID
 * @desc Some traits offer a dropdown selection. The is the number you select there. It starts counting at 0. 
 * @type number
 * @default 0
 * 
 * @arg value
 * @text Value
 * @desc This value is for traits that use individual values.
 * @type number
 * @default 1.00
 * @decimals 2
 *
 * @command RemoveClassTrait
 * @text RemoveClassTrait
 * @desc Removes a custom class trait
 *
 * @arg classID
 * @text Class
 * @desc Which class-trait do you want to remove?
 * @type class
 * @default 1
 * 
 * @arg traitCode
 * @text traitCode
 * @desc Which trait-code do you want to remove?
 * @type select
 * @default Element Rate
 * 
 * @option Element Rate
 * @value 11
 * @option Debuff Rate
 * @value 12
 * @option State Rate
 * @value 13
 * @option State Resist
 * @value 14
 * @option Parameter
 * @value 21
 * @option X-Parameter
 * @value 22
 * @option S-Parameter
 * @value 23
 * @option Attack Element
 * @value 31
 * @option Attack State
 * @value 32
 * @option Attack Speed
 * @value 33
 * @option Attack Times+
 * @value 34
 * @option Attack Skill
 * @value 35
 * @option Add Skill Type
 * @value 41
 * @option Seal Skill Type
 * @value 42
 * @option Add Skill
 * @value 43
 * @option Seal Skill
 * @value 44
 * @option Equip Weapon
 * @value 51
 * @option Equip Armor
 * @value 52
 * @option Lock Equip
 * @value 53
 * @option Seal Equip
 * @value 54
 * @option Slot Type
 * @value 55
 * @option Action Times+
 * @value 61
 * @option Special Flag
 * @value 62
 * @option Collapse Effect
 * @value 63
 * @option Party Ability
 * @value 64
 * 
 * @arg dataID
 * @text Data ID
 * @desc Some traits offer a dropdown selection. The is the number you select there.
 * @type number
 * @default 1
 * 
 * @arg value
 * @text Value
 * @desc This value is for traits that use individual values.
 * @type number
 * @default 1.00
 * @decimals 2
 * 
 * @command AddActorTrait
 * @text AddActorTrait
 * @desc Adds a trait to an actor
 *
 * @arg actorID
 * @text Actor ID
 * @desc Which actor trait do you want to add?
 * @type actor
 * @default 1
 * 
 * @arg traitCode
 * @text traitCode
 * @desc Which trait-code do you want to add?
 * @type select
 * @default Element Rate
 * 
 * @option Element Rate
 * @value 11
 * @option Debuff Rate
 * @value 12
 * @option State Rate
 * @value 13
 * @option State Resist
 * @value 14
 * @option Parameter
 * @value 21
 * @option X-Parameter
 * @value 22
 * @option S-Parameter
 * @value 23
 * @option Attack Element
 * @value 31
 * @option Attack State
 * @value 32
 * @option Attack Speed
 * @value 33
 * @option Attack Times+
 * @value 34
 * @option Attack Skill
 * @value 35
 * @option Add Skill Type
 * @value 41
 * @option Seal Skill Type
 * @value 42
 * @option Add Skill
 * @value 43
 * @option Seal Skill
 * @value 44
 * @option Equip Weapon
 * @value 51
 * @option Equip Armor
 * @value 52
 * @option Lock Equip
 * @value 53
 * @option Seal Equip
 * @value 54
 * @option Slot Type
 * @value 55
 * @option Action Times+
 * @value 61
 * @option Special Flag
 * @value 62
 * @option Collapse Effect
 * @value 63
 * @option Party Ability
 * @value 64
 * 
 * @arg dataID
 * @text Data ID
 * @desc Some traits offer a dropdown selection. The is the number you select there. Starts counting at 0.
 * @type number
 * @default 1
 * 
 * @arg value
 * @text Value
 * @desc This value is for traits that use individual values.
 * @type number
 * @default 1.00
 * @decimals 2
 * 
 * @command RemoveActorTrait
 * @text RemoveActorTrait
 * @desc Removes a custom trait from actor
 *
 * @arg actorID
 * @text Actor ID
 * @desc Which actor you want to remove the trait from?
 * @type class
 * @default 1
 * 
 * @arg traitCode
 * @text traitCode
 * @desc Which trait-code do you want to remove?
 * @type select
 * @default Element Rate
 * 
 * @option Element Rate
 * @value 11
 * @option Debuff Rate
 * @value 12
 * @option State Rate
 * @value 13
 * @option State Resist
 * @value 14
 * @option Parameter
 * @value 21
 * @option X-Parameter
 * @value 22
 * @option S-Parameter
 * @value 23
 * @option Attack Element
 * @value 31
 * @option Attack State
 * @value 32
 * @option Attack Speed
 * @value 33
 * @option Attack Times+
 * @value 34
 * @option Attack Skill
 * @value 35
 * @option Add Skill Type
 * @value 41
 * @option Seal Skill Type
 * @value 42
 * @option Add Skill
 * @value 43
 * @option Seal Skill
 * @value 44
 * @option Equip Weapon
 * @value 51
 * @option Equip Armor
 * @value 52
 * @option Lock Equip
 * @value 53
 * @option Seal Equip
 * @value 54
 * @option Slot Type
 * @value 55
 * @option Action Times+
 * @value 61
 * @option Special Flag
 * @value 62
 * @option Collapse Effect
 * @value 63
 * @option Party Ability
 * @value 64
 * 
 * @arg dataID
 * @text Data ID
 * @desc Some traits offer a dropdown selection. The is the number you select there.
 * @type number
 * @default 1
 * 
 * @arg value
 * @text Value
 * @desc This value is for traits that use individual values.
 * @type number
 * @default 1.00
 * @decimals 2
*/

(() => {
    'use strict';

    // Get parameter-values just in case this plugin will get some settings in the future
    const params = PluginManager.parameters("ME_CustomTraits"); 
        
    /*
    *   OVERLOADS
    *   > using existing functions to extend their functionality
    *   > or use them to call my own script at the right time
    */
    const _Game_System_initialize = Game_System.prototype.initialize;
    Game_System.prototype.initialize = function() {
        _Game_System_initialize.call(this);
    
        // Cleanup global Data that doesn't get cleaned up when loading a savegame
        // more details on that are waiting a bit further down
        cleanupData();
    
        // Create Arrays if they don't exist yet
        if (!this.ME_customActorTraits) {
            this.ME_customActorTraits = [];
        }

        if (!this.ME_customClassTraits) {
            this.ME_customClassTraits = [];            
        }
    };

    // This overwrites (but keeps the original functionality) the function that 
    // gets called whenever the game loads a save file
    // It loads in the custom traits we added
    const _Game_System_onAfterLoad = Game_System.prototype.onAfterLoad;        
    Game_System.prototype.onAfterLoad = function() {
        _Game_System_onAfterLoad.apply(this, arguments);

        loadCustomClassTraits();
    };

    /*
    *   CUSTOM PRIVATE FUNCTIONS
    *   > functions that are only used withing this plugin
    *   > cannot be called from the outside
    */   
    // Load custom traits from savefile-data into database data
    function loadCustomClassTraits() {
        // Load class traits
        for (let index = 1; index < $dataClasses.length; index++) 
        {
            if ($gameSystem.ME_customClassTraits[index] !== undefined) 
            {
                $dataClasses[index].traits = $dataClasses[index].traits.concat($gameSystem.ME_customClassTraits[index]);
                
                // filter duplicate data
                // TODO: Look for a way to prevent duplicate data from existing :P
                let uniqueTraits = $dataClasses[index].traits.filter((v, i, a) => {
                    return a.findIndex(t => (t.code === v.code && t.dataId === v.dataId && t.value === v.value)) === i;
                });
                
                $dataClasses[index].traits = uniqueTraits;
            }
        }

        // Load custom actor traits
        for (let aindex = 1; aindex < $gameActors._data.length; aindex++) 
        {
            if ($gameActors.actor(aindex) !== undefined && $gameActors.actor(aindex) !== null && $gameSystem.ME_customActorTraits[aindex] !== undefined) 
            {
                $gameActors.actor(aindex).traitObjects()[0].traits = $gameActors.actor(aindex).traitObjects()[0].traits.concat($gameSystem.ME_customActorTraits[aindex]);
                
                // filter duplicate data
                let uniqueTraits = $gameActors.actor(aindex).traitObjects()[0].traits.filter((v, i, a) => {
                    return a.findIndex(t => (t.code === v.code && t.dataId === v.dataId && t.value === v.value)) === i;
                });
                
                $gameActors.actor(aindex).traitObjects()[0].traits = uniqueTraits;
            }
        }
    }

    // cleanup is necessary as this plugins appends its own data to $dataClasses
    // which is meant to be static data from DB that doesn't change at runtime
    // so the engine only reads this data once on startup and never reloads/resets this
    // on its own. So we just remove everything that got added by this plugin at some point
    function cleanupData() {
        for (let index = 1; index < $dataClasses.length; index++) 
        {
            // just filters everything with the "active" tag out and overwrites the array
            let cleanTraits = $dataClasses[index].traits.filter((v, i, a) => {
                return a.findIndex(t => (t.active === true)) !== i;
            });
        
            $dataClasses[index].traits = cleanTraits;
        }
    }    

    /*
    *   REGISTER PLUGIN COMMANDS
    *   > registering those commands makes them available withing the RPG Maker editor
    */
    // Plugin-command for adding trait to actor
    PluginManager.registerCommand('ME_CustomTraits', 'AddActorTrait', args => {
        let actorID     = Number(args.actorID);
        let traitCode   = Number(args.traitCode);
        let dataID      = Number(args.dataID);
        let value       = Number(args.value);
        let active      = Boolean(true);

        // Prepare trait to add
        let trait = {code: traitCode, dataId: dataID, value: value, active: active};

        // Push our trait into the global actor trait array
        //$dataClasses[classID].traits.push(trait);
        $gameActors.actor(actorID).traitObjects()[0].traits.push(trait);

        // Check if array with "classID"-index already exists, else create it
        if ($gameSystem.ME_customActorTraits[actorID] === undefined) 
        {
            $gameSystem.ME_customActorTraits[actorID] = [];
            $gameSystem.ME_customActorTraits[actorID].push(trait);
        } else {
            $gameSystem.ME_customActorTraits[actorID].push(trait);
        }
    });

    // Plugin command to remove trait from actor
    PluginManager.registerCommand('ME_CustomTraits', 'RemoveActorTrait', args => {
        let actorID     = Number(args.actorID);
        let traitCode   = Number(args.traitCode);
        let dataID      = Number(args.dataID);
        let value       = Number(args.value);
        let active      = Boolean(true);

        // filter the existing array to find entries with the same values
        // returns and saves the filtered array to a new array
        // old array gets overwritten by the filtered array
        let newActorTraitsArray = $gameActors.actor(actorID).traitObjects()[0].traits.filter((v, i, a) => {
            return a.findIndex(t => (t.code === traitCode && t.dataId === dataID && t.value === value)) !== i;
        });

        // overwrite the old array with the filtered one
        $gameActors.actor(actorID).traitObjects()[0].traits = newActorTraitsArray;

        // also remove it from the custom class array in $gameSystem so it also gets deleted from savefile
        let newGameSystemArray = $gameSystem.ME_customActorTraits[actorID].filter((v, i, a) => {
            return a.findIndex(t => (t.code === traitCode && t.dataId === dataID && t.value === value)) !== i;
        });

        $gameSystem.ME_customActorTraits[actorID] = newGameSystemArray;
    });


    // plugin-command to add a trait to a class
    PluginManager.registerCommand('ME_CustomTraits', 'AddClassTrait', args => {
        // we need to make sure that the arguments are interpreted as integers
        // somehow sometimes they are stored as strings which can cause issues
        let classID     = Number(args.classID);
        let traitCode   = Number(args.traitCode);
        let dataID      = Number(args.dataID);
        let value       = Number(args.value);
        let active      = Boolean(true);

        // Prepare trait to add
        let trait = {code: traitCode, dataId: dataID, value: value, active: active};

        // Push our trait into the global $dataClass
        $dataClasses[classID].traits.push(trait);

        // Check if array with "classID"-index already exists, else create it
        if ($gameSystem.ME_customClassTraits[classID] === undefined) 
        {
            $gameSystem.ME_customClassTraits[classID] = [];
            $gameSystem.ME_customClassTraits[classID].push(trait);
        } else {
            $gameSystem.ME_customClassTraits[classID].push(trait);
        }
    });

    // plugin-command to remove trait from class
    PluginManager.registerCommand('ME_CustomTraits', 'RemoveClassTrait', args => {
        let classID     = Number(args.classID);
        let traitCode   = Number(args.traitCode);
        let dataID      = Number(args.dataID);
        let value       = Number(args.value);
        let active      = Boolean(args.active);

        // filter stuff from the dataclass variable (which is stuff loaded from the db)
        // removes every entry with the specified values and overwrites the old array
        let newDataClassesArray = $dataClasses[classID].traits.filter((v, i, a) => {
            return a.findIndex(t => (t.code === traitCode && t.dataId === dataID && t.value === value)) !== i;
        });

        // overwrite the old array with the filtered one
        $dataClasses[classID].traits = newDataClassesArray;

        // also remove it from the custom class array in $gameSystem so it also gets deleted from savefile
        let newGameSystemArray = $gameSystem.ME_customClassTraits[classID].filter((v, i, a) => {
            return a.findIndex(t => (t.code === traitCode && t.dataId === dataID && t.value === value)) !== i;
        });

        $gameSystem.ME_customClassTraits[classID] = newGameSystemArray;
    });

})();

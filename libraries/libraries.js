// variables <<<

var Data          = []
// var Categories = []
var DDMSelection  = "ddmall" // DropDownMenu initialization

// Lua versions shown in the table, oldest first. The last one counts as "up to date".
// To add a new Lua version, extend this list, add a column header and a filter entry in libraries.html,
// and add the version to the "lua" object of the data files.
var LuaVersions   = ["51", "52", "53", "54", "55"]
var LatestLua     = LuaVersions[LuaVersions.length - 1]

var Unknown       = '<span title="Unknown" class="grey"><span class="glyphicon glyphicon-minus"></span></span>'
var Supported     = '<span title="Supported" class="green"><span class="glyphicon glyphicon-ok"></span></span>'
var NotSupported  = '<span title="Not supported" class="red"><span class="glyphicon glyphicon-remove"></span></span>'
var Active        = '<span title="Active" class="glyphicon glyphicon-heart"></span>'
var Dead          = '<span title="Unmaintained" class="glyphicon glyphicon-flag"></span>'
var HelpNeeded    = '<span title="Help needed" class="glyphicon glyphicon-plus"></span>'
var NewMaintainer = '<span title="New maintainer" class="glyphicon glyphicon-user"></span>'
var UnknownStatus = '<span title="Status unknown" class="grey glyphicon glyphicon-question-sign"></span>'

// >>>

function isFilteredOut(Item) // <<<
{
   if(DDMSelection == "ddmout")                { return Item.lua[LatestLua] === true }
   if(DDMSelection.startsWith("ddmlua"))       { return Item.lua[DDMSelection.slice(6)] !== true }
   if(DDMSelection == "ddmactive")             { return Item.status.active !== true }
   if(DDMSelection == "ddmdead")               { return Item.status.active !== false }
   if(DDMSelection == "ddmhelp")               { return Item.status.help !== true }
   if(DDMSelection == "ddmnew")                { return Item.status.maintainer !== true }
   return false
} // >>>

function fillTable() // <<<
{
   var tbody = document.getElementById("databody")

   $("#databody").empty()

   for(var i=0; i < Data.length; i++)
   {
      if(isFilteredOut(Data[i])){continue}

      // Add maintainance status
      var modstatus = (Data[i].status.active === true  ? Active
                     : Data[i].status.active === false ? Dead
                     : UnknownStatus)
                    + (Data[i].status.help       ? HelpNeeded : '' )
                    + (Data[i].status.maintainer ? NewMaintainer : '')

      // Adds support to Lua versions
      var modluaver = ''
      for(let ver of LuaVersions)
      {
         let info = Data[i].lua[ver]
         let support = info ? Supported : ( info == false ? NotSupported : Unknown )
         modluaver += `<td data-luaver="${ver[0]}.${ver.slice(1)}">${support}</td>`
      }

      // Tags, shown under the description. Clicking a tag searches for it.
      var tags = Data[i].tags || []
      var modtags = tags.map(function(Tag) { return `<span class="tag" title="Search for ${Tag}">${Tag}</span>` }).join('')

      var tr = tbody.insertRow(-1)
      tr.dataset.tags = tags.join("|")
      tr.innerHTML = `<td><a href="${Data[i].link}" target="_blank">${Data[i].name}</a></td>`
                   + `<td><span class="description">${Data[i].description}</span><div class="tags">${modtags}</div></td>`
                   + `<td class="status">${modstatus}</td>${modluaver}`
   }

   filterTable() // keep the search box filter after the table was rebuilt
} // >>>

function fillLegend() // <<<
{
   // the icons and their meaning, same as used in the table
   var Groups = [[Active, Dead, UnknownStatus, HelpNeeded, NewMaintainer], [Supported, NotSupported, Unknown]]

   document.getElementById("legend").innerHTML = Groups.map(function(Group)
   {
      return '<span class="group">' + Group.map(function(Icon)
      {
         let Meaning = Icon.match(/title="([^"]*)"/)[1]
         return `<span class="entry">${Icon} ${Meaning}</span>`
      }).join('') + '</span>'
   }).join('<span class="separator">|</span>')
} // >>>

function loadData() // <<<
{
   var nocache = "?_=" + new Date().getTime()

   $.getJSON("data.json" + nocache).then(function(Filenames)
   {
      // load all data files in parallel, Promise.all keeps the order of data.json.
      // A file that fails to load or parse is reported in the console and skipped.
      return Promise.all(Filenames.map(function(Filename)
      {
         return $.getJSON(Filename + nocache).then(null, function()
         {
            console.error("Could not load " + Filename)
            return $.Deferred().resolve(null)
         })
      }))
   }).then(function(Items)
   {
      Data = Items.filter(function(Item) { return Item !== null })
      fillTable()
   })
} // >>>

function filterTable() // <<<
{
   // a row is shown if the search text is part of its name, its description or one of its tags
   var filter = document.getElementById("searchbox").value.toUpperCase()
   var rows   = document.getElementById("databody").rows

   for(var i = 0; i < rows.length; i++)
   {
      var name        = rows[i].cells[0].textContent.toUpperCase()
      var description = rows[i].querySelector(".description").textContent.toUpperCase()
      var tags        = rows[i].dataset.tags ? rows[i].dataset.tags.toUpperCase().split("|") : []
      var match       = name.indexOf(filter) > -1
                     || description.indexOf(filter) > -1
                     || tags.some(function(Tag) { return Tag.indexOf(filter) > -1 })

      rows[i].style.display = match ? "" : "none"
   }
} // >>>
 
$(document).ready(function() // <<<
{ 
   fillLegend()
   loadData()

   // clicking a tag puts it into the search box
   $('#databody').on('click', '.tag', function()
   {
      document.getElementById("searchbox").value = $(this).text()
      filterTable()
   });

   $('.dropdown').click(function()
   {
      $(this).attr('tabindex', 1).focus();
      $(this).toggleClass('active');
      $(this).find('.dropdown-menu').slideToggle(300);
   });
   
   $('.dropdown').focusout(function()
   {
      $(this).removeClass('active');
      $(this).find('.dropdown-menu').slideUp(300);
   });
   
   $('.dropdown .dropdown-menu li').click(function()
   {
      $(this).parents('.dropdown').find('span').text($(this).text());
      $(this).parents('.dropdown').find('input').attr('value', $(this).attr('id'));
   });
   
   $('.dropdown-menu li').click(function()
   {
      DDMSelection = $(this).parents('.dropdown').find('input').val()
      fillTable()
   }); 
}) // >>>

$(document).ready(function() // <<<
{ 
   // $(".fldhead").click(function()
   //    {
   //       $(this)  
   //          .nextUntil("tr.fldhead")
   //          .toggle();
   //
   //       if($(this).next("tr").is(":hidden"))
   //       {
   //          $('span:first', this).replaceWith('<span class="glyphicon glyphicon-plus-sign"></span>');
   //       }
   //       else
   //       {
   //          $('span:first', this).replaceWith('<span class="glyphicon glyphicon-minus-sign"></span>');
   //       }
   //
   //    });
   //

   // init()
   $('.graph-bar').each(function()
   {
      var dataWidth = $(this).data('value');
      $(this).css("width", dataWidth + "%");
   });
}) // >>>

// $(document).keydown(function(k) // <<<
//    {
//       if(k.which == 67) #<{(| c |)}>#
//       {
//          $('.fldhead').each(function()
//             {
//                $('span:first', this).replaceWith('<span class="glyphicon glyphicon-plus-sign"></span>');
//                $(this)  
//                   .nextUntil("tr.fldhead")
//                   .hide();
//             });
//       }
//
//       if(k.which == 69) #<{(| e |)}>#
//       {
//          $('.fldhead').each(function()
//             {
//                $('span:first', this).replaceWith('<span class="glyphicon glyphicon-minus-sign"></span>');
//                $(this)  
//                   .nextUntil("tr.fldhead")
//                   .show();
//             });
//       }
//    }); // >>>

// vim: fmr=<<<,>>> fdm=marker sts=3 ts=3 sw=3

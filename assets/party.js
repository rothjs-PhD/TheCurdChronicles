'use strict';
const partySelections=[
  {
    "name": "Dunbarton Blue",
    "maker": "Roelli",
    "url": "https://saxelbycheese.com/products/dunbarton-blue",
    "seller": "Saxelby Cheese"
  },
  {
    "name": "Ladysmith",
    "maker": "Samish Bay Cheese and Whey More",
    "url": "https://samishbay.com/store/order/shipped-delivery",
    "seller": "Samish Bay Cheese",
    "note": "Select Fresh Ladysmith on the order form; shipping is seasonal."
  },
  {
    "name": "Challerhocker",
    "maker": "Käserei Tufertschwil AG",
    "url": "https://www.murrayscheese.com/dp/challerhocker",
    "seller": "Murray’s Cheese"
  },
  {
    "name": "Jake's Nettle Gouda",
    "maker": "Jake's Gouda Cheese",
    "url": "https://jakesgoudacheese.com/shop/jakes-nettle-blend/",
    "seller": "Jake’s Gouda Cheese"
  },
  {
    "name": "Sofia",
    "maker": "Capriole Goat Cheeses",
    "url": "https://www.capriolegoatcheese.com/all-products/sofia-crate",
    "seller": "Capriole Goat Cheese"
  },
  {
    "name": "Taleggio",
    "maker": "GILDO dei F.lli CIRESA W. & c. s.n.c.",
    "url": "https://www.chessecheese.com/shop/p/taleggio-dop-ciresa",
    "seller": "C. Hesse Cheese",
    "note": "Taleggio DOP by Ciresa is a purchase alternative; exact Gildo maker identity is unconfirmed."
  },
  {
    "name": "CamemBertha",
    "maker": "Four Fat Fowl",
    "url": "https://www.fourfatfowl.com/products/camembertha",
    "seller": "Four Fat Fowl",
    "alternate": "https://www.fourfatfowl.com/where-to-buy"
  }
];
const partyItems=partySelections.map(p=>({...p,record:data.find(r=>r.name===p.name&&r.maker===p.maker)}));
function partyIcon(r){return cheeseWedge(r).replaceAll('unknown-color-'+r.id,'board-unknown-color-'+r.id)||'<div class="cheese-color"><svg class="cheese-wedge" viewBox="0 0 100 50" role="img" aria-label="Cheese silhouette; colors not recorded"><title>Colors not recorded</title><path d="M5 27 L91 24 L91 40 Q50 45 5 43 Z M5 27 L67 5 Q83 9 91 24 Z" fill="#f5f0e6" stroke="#77684f" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="3 2"/></svg></div>'}
$('partyBoard').innerHTML=partyItems.map((p,i)=>p.record?'<a class="party-tile" href="#party-cheese-'+i+'">'+partyIcon(p.record)+'<strong>'+esc(p.record.name)+'</strong><span>'+esc(p.record.style)+'</span></a>':'<div class="party-tile"><strong>'+esc(p.name)+'</strong><span>Record unavailable</span></div>').join('');
$('partyCards').innerHTML=partyItems.map((p,i)=>{
if(!p.record)return '<article class="cheese" id="party-cheese-'+i+'"><h3>'+esc(p.name)+'</h3><p>Tasting record unavailable.</p></article>';
const purchase='<div class="party-purchase"><a class="btn primary" href="'+safeLink(p.url)+'" target="_blank" rel="noopener noreferrer">Buy from '+esc(p.seller)+' ↗</a>'+(p.note?'<p class="small">'+esc(p.note)+'</p>':'')+(p.alternate?'<a class="small" href="'+safeLink(p.alternate)+'" target="_blank" rel="noopener noreferrer">Other ordering options</a>':'')+'</div>';
return card(p.record).replace('<article class="cheese"','<article id="party-cheese-'+i+'" tabindex="-1" class="cheese"').replace('<details>',purchase+'<details>');
}).join('');

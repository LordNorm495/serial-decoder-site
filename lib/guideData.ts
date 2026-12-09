import type { BrandKey } from './decoders'
export interface GuideTable { heading:string; intro:string; columns:string[]; rows:string[][] }
export interface GuideExtra { heading:string; body:string; link?:{href:string;label:string} }
export interface Guide { title:string; format:string; example:string; meaning:string; scope:string; pitfalls:string[]; sources:{title:string;url:string}[]; products?:GuideTable; extras?:GuideExtra[] }
export const guides:Record<string,Guide> = {
  "carrier": {
    "title": "Carrier / Bryant / Payne: week before year",
    "format": "WWYY + factory + five sequence digits",
    "example": "0512C12345",
    "meaning": "Week 5 of 2012; C identifies the factory.",
    "scope": "The documented ten-character layout is supported. Earlier letter-based schemes and other product lines require their own model documentation.",
    "pitfalls": [
      "Read the first four characters before interpreting any letters. A plant letter does not encode the year in this format.",
      "Compare the outdoor and indoor labels separately; a replacement condenser does not date the furnace.",
      "Fiscal production weeks do not identify an exact calendar day. Do not convert them into a precise installation date."
    ],
    "sources": [
      {
        "title": "Carrier 38AU serial nomenclature, figure 2",
        "url": "https://www.shareddocs.com/hvac/docs/1009/Public/01/38AU-12SI.pdf"
      },
      {
        "title": "Carrier/Bryant service manual: unit identification",
        "url": "https://www.shareddocs.com/hvac/docs/1009/Public/0F/SM180CNV-280ANV-01.pdf"
      },
      {
        "title": "Carrier warranty lookup",
        "url": "https://www.carrier.com/us/en/residential/your-carrier-product/warranty/"
      }
    ]
  },
  "goodman": {
    "title": "Goodman / Amana HVAC / Daikin: year and month",
    "format": "YYMM + six sequence digits",
    "example": "1306123456",
    "meaning": "June 2013, not week 6.",
    "scope": "This rule is limited to ten-digit numeric HVAC serials. It does not apply to Amana kitchen/laundry appliances or every Daikin product worldwide.",
    "pitfalls": [
      "A month over 12 is a mismatch, not permission to reinterpret the code as a week.",
      "Use the whole equipment label, not the serial on an individual motor or compressor.",
      "Two-digit year estimates use 1980\u20132079; unusually old equipment needs direct confirmation."
    ],
    "sources": [
      {
        "title": "Goodman limited warranty date-code explanation",
        "url": "https://apps.goodmanmfg.com/brochures/files/55f9bce7bd52bPW-CFURNU.pdf"
      },
      {
        "title": "Daikin furnace limited warranty: YYMM date-code explanation",
        "url": "https://daikincomfort.com/docs/default-source/general/warranty-certificates/pwdfurntts.pdf"
      }
    ]
  },
  "lennox": {
    "title": "Lennox: plant, year, then month letter",
    "format": "Two plant digits + YY + month letter + five sequence digits",
    "example": "5820F12345",
    "meaning": "Plant 58, year 2020, F = June. This is an illustrative example.",
    "scope": "The tool supports the numeric plant-code layout shown in Lennox nomenclature. A serial from another era or product family may not follow this sequence.",
    "pitfalls": [
      "The third and fourth characters give the year; starting at the fourth character shifts the date.",
      "The fifth character is a month letter. I is omitted; J is September.",
      "Retain the model suffix when asking Lennox about parts; a manufacturing date alone is not a parts identifier."
    ],
    "sources": [
      {
        "title": "Lennox model and serial nomenclature",
        "url": "https://www.lennox.com/lib/legacy-res/pdfs/lennox_model_and_serial_nomenclature.pdf"
      }
    ]
  },
  "icp": {
    "title": "ICP brands: keep the year and week together",
    "format": "Factory letter + YYWW + five sequence digits",
    "example": "V102212345",
    "meaning": "Year 2010, week 22.",
    "scope": "For matching ten-character ICP formats used by Heil, Comfortmaker, Tempstar and Keeprite. Confirm the product manual; a shared brand group is not proof that every unit uses this format.",
    "pitfalls": [
      "ICP and York are separate date-code systems. Do not apply a York letter chart.",
      "The first letter is a factory identifier; the next four digits carry the date.",
      "Ductless, replacement components and legacy units may differ. Keep the complete model when escalating a mismatch."
    ],
    "sources": [
      {
        "title": "ICP service manual: serial nomenclature, page 16",
        "url": "https://www.shareddocs.com/hvac/docs/1011/Public/02/42108920401_ICP_27039.pdf"
      }
    ]
  },
  "rheem": {
    "title": "Rheem / Ruud HVAC: week before year",
    "format": "One or two prefix letters + WWYY + five sequence digits",
    "example": "TM159799999",
    "meaning": "Week 15 of 1997.",
    "scope": "The automatic tool handles the simple prefix layout. Rheem also places date blocks inside longer serials. Water-heater serials are not decoded with this HVAC rule.",
    "pitfalls": [
      "Read week then year after the relevant factory letter, not year then week.",
      "For a long serial with several letters, use its model-specific nomenclature to identify the date block.",
      "Keep the leading letters and zeros when sending a photo or requesting warranty confirmation."
    ],
    "sources": [
      {
        "title": "Rheem: preparing for an HVAC contractor",
        "url": "https://www.rheem.com/air-conditioning/articles/what-to-know-before-meeting-with-an-hvac-contractor/"
      },
      {
        "title": "Rheem air-handler serial explanation, page 4",
        "url": "https://pts.myrheem.com/docstore/webdocs/ServiceDocs/histlib/pdfs/Parts/Air_Handler/BHB_CGHJ.pdf"
      }
    ]
  },
  "ge": {
    "title": "GE Appliances: repeating year letters",
    "format": "Month letter + year letter + six digits, sometimes a final letter",
    "example": "GA123456A",
    "meaning": "G = April; A can mean 2025, 2013, 2001 or older cycles. The model is needed to choose.",
    "scope": "Uses the GE Appliances US date chart, which GE publishes for GE-branded appliances. GE has separate pages for Monogram, Caf\u00e9 and RCA; this tool does not extend the chart to any other brand. It lists possible years instead of claiming the newest one is correct.",
    "pitfalls": [
      "The date is in the first two letters, not the second and third characters.",
      "Month letters are A D F G H L M R S T V Z, not a simple alphabetical sequence.",
      "Use a receipt, model-specific manual or GE support to resolve repeated year codes. A manual print date is supporting context, not the exact build date."
    ],
    "sources": [
      {
        "title": "GE Appliances official manufacture-date chart",
        "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16195"
      },
      {
        "title": "GE model and serial label locator",
        "url": "https://www.geappliances.com/ge/find-model-serial-number/"
      }
    ]
  },
  "lg": {
    "title": "LG: month is clear, decade needs evidence",
    "format": "Year digit + two-digit month + remaining identifier",
    "example": "503AB12345",
    "meaning": "March in a year ending in 5; the decade is not encoded in that digit. Illustrative example.",
    "scope": "Applies to LG appliance serials beginning with three numeric date characters. The result lists possible decades from 1990 onward; these candidates do not prove that a particular model existed in each year.",
    "pitfalls": [
      "The first character is the year digit, not the second.",
      "Never pick a decade solely because it makes the appliance look newer.",
      "An outdoor HVAC unit and a household appliance can share a date pattern without sharing warranty terms."
    ],
    "sources": [
      {
        "title": "LG USA model and serial-number guide",
        "url": "https://www.lg.com/us/support/help-library/how-to-find-my-lg-model-and-serial-number-CT00000317-20152254906058"
      },
      {
        "title": "LG USA: product code format and label locations by appliance",
        "url": "https://www.lg.com/us/support/help-library/how-to-find-your-models-product-code--20155332842712"
      },
      {
        "title": "LG USA: model and serial number on TVs and other products",
        "url": "https://www.lg.com/us/support/help-library/how-to-find-my-lg-model-and-serial-number-CT00000303-20152254906058"
      }
    ],
    "products": {
      "heading": "Where LG puts the model and serial label",
      "intro": "Locations as LG describes them in its US help library. The model, product code and serial are printed on the same label.",
      "columns": [
        "Product",
        "Label location",
        "Note"
      ],
      "rows": [
        [
          "Refrigerator",
          "Inside, on the right side of the refrigerator compartment liner; on newer models, the left side",
          "Open the door fully; the label is on the side wall."
        ],
        [
          "Front-load washer and dryer",
          "Silver label on the front panel behind the door, usually near the top",
          "Visible with the door open."
        ],
        [
          "Top-load washer",
          "Rear panel near the top, under the lid at the bottom right, or the top right corner of the left side panel",
          "Check all three before moving the machine."
        ],
        [
          "Dishwasher",
          "Right side of the door when opened, or the right side of the tub liner",
          "Do not confuse it with the rack part numbers."
        ],
        [
          "Range",
          "Left side of the door or drawer, or the left side of the bottom drawer frame",
          "Let the oven cool first."
        ],
        [
          "Wall oven",
          "Underside of the control panel",
          "A flashlight helps."
        ],
        [
          "Cooktop",
          "Front of the bottom panel, under the counter",
          "You will need to open the cabinet below."
        ],
        [
          "TV",
          "On the back of the set",
          "On 2018 and newer sets LG says pressing MUTE three times on the remote shows the model information."
        ]
      ]
    },
    "extras": [
      {
        "heading": "Can I find the LG model number from the serial number?",
        "body": "Not by decoding it. The serial identifies one unit and does not contain the model. Both are printed on the same label, so the fastest route is the label location in the table above. LG also uses a third identifier, the product code: more than ten letters and digits with a period in the middle, such as GM-B223DSXM.ASTCNA0 for a refrigerator. If LG support asks for a product code, that is the one they mean, and it is not the serial."
      },
      {
        "heading": "LG TV serial numbers",
        "body": "This calculator is for household appliance serials. LG\u2019s help pages explain where a TV\u2019s model and serial are found, on the back of the set and in the on-screen support menu, but no LG page found so far explains a date code for TV serials. This site does not guess one. For a TV, use the model number to find the model year and LG support for the manufacture date."
      },
      {
        "heading": "What a serial lookup can and cannot tell you",
        "body": "It can give a month and a short list of possible years. It cannot confirm warranty coverage, whether the unit was registered, or whether it has been reported stolen. For coverage, contact LG support with the model, the serial and your proof of purchase."
      }
    ]
  },
  "whirlpool": {
    "title": "Whirlpool: the plant prefix and the product decide the format",
    "format": "Plant prefix + year character + two-digit week + five sequence digits",
    "example": "M82510000",
    "meaning": "M dryer example: week 25, year ending in 8. The cited 2019 manual identifies its example as 2018.",
    "scope": "Automatic estimates cover the serial layouts Whirlpool prints in its own service manuals: 27-inch front-load dryers (M) and washers (C), 24-inch dishwashers (F), smart wall ovens (D) and the all-in-one washer/dryer (TF). Refrigerators, ranges, microwaves, top-load washers and older letter-year codes are not calculated because no Whirlpool document for their serial format has been found.",
    "pitfalls": [
      "Do not use a universal month-letter chart: every documented Whirlpool example uses a numeric production week.",
      "One plant character and two plant characters shift the date positions. TF is a two-letter prefix.",
      "A year digit repeats every ten years. The 2019 dryer and washer manuals give 8 = 2018 and 9 = 2019; an 8 on an older machine can be 2008.",
      "The letter in the model number is the year the model was introduced, not the year your appliance was built. Read the date from the serial."
    ],
    "sources": [
      {
        "title": "Whirlpool & Maytag 27-inch front-load dryers, service manual W11169659: serial nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201906/service-manual-w11169659.pdf"
      },
      {
        "title": "Whirlpool & Maytag 27-inch front-load washers, service manual W11169652: serial nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201905/service-manual-w11169652-reva-27in-front-load-washers.pdf"
      },
      {
        "title": "Amana and Whirlpool 24-inch dishwashers, technical manual W11542838: serial nomenclature and year codes",
        "url": "https://www.whirlpool.ca/content/dam/global/documents/202305/technical-manual-w11542838-reva.pdf"
      },
      {
        "title": "Whirlpool smart wall ovens, nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201809/service-manual-w11174422-whirlpool-smart-wall-ovens.pdf"
      },
      {
        "title": "Whirlpool all-in-one washer/dryer, nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201809/service-manual-w11243198-smart-all-in-one-washer-dryer.pdf"
      },
      {
        "title": "Whirlpool side-by-side refrigerators, service manual W11296289 (model nomenclature only)",
        "url": "https://whirlpool.com/content/dam/global/documents/202403/Service-Manual-W11296289-Side-X-Side-Refrigerator.pdf"
      },
      {
        "title": "Whirlpool Product Help: where the model and serial label is located",
        "url": "https://producthelp.whirlpool.com/FAQ/Where_is_my_Model_and_Serial_Number_Located%253F"
      }
    ],
    "products": {
      "heading": "Whirlpool serial formats by appliance type",
      "intro": "Find your appliance in the first column. The prefix and year codes come from the Whirlpool manual named in the references; the label locations are from Whirlpool Product Help.",
      "columns": [
        "Appliance",
        "Serial prefix in Whirlpool\u2019s manual",
        "Where the label is",
        "On this page"
      ],
      "rows": [
        [
          "Front-load dryer (27-inch)",
          "M = Marion, OH. Example M 8 25 10000: 2018, week 25",
          "Inside the dryer door, on the rim of the opening",
          "Calculated"
        ],
        [
          "Front-load washer (27-inch)",
          "C = Clyde, OH. Example C 8 25 10000: 2018, week 25",
          "Inside the washer door, on the rim of the opening",
          "Calculated"
        ],
        [
          "Built-in dishwasher (24-inch)",
          "F = Findlay, OH. Example F X 25 10000: 2020, week 25. Year codes listed: 9 = 2019, X = 2020, A = 2021, B = 2022",
          "Left side of the tub frame",
          "Calculated"
        ],
        [
          "Smart wall oven",
          "D prefix, then year digit and week",
          "On the top of the oven cavity",
          "Calculated"
        ],
        [
          "All-in-one washer/dryer",
          "TF prefix, then year digit and week",
          "On the door frame, just inside the door",
          "Calculated"
        ],
        [
          "Refrigerator",
          "Not documented. Whirlpool\u2019s side-by-side manual explains the model number only",
          "Side-by-side: inside, right-hand side. Top-freezer, bottom-freezer and French door: inside, left-hand side",
          "Not calculated"
        ],
        [
          "Top-load washer",
          "No Whirlpool-hosted serial format found",
          "Beneath the lid, on the tub rim",
          "Not calculated"
        ],
        [
          "Range",
          "No Whirlpool-hosted serial format found",
          "On the oven frame or the storage drawer frame",
          "Not calculated"
        ],
        [
          "Over-the-range microwave",
          "No Whirlpool-hosted serial format found",
          "On the front frame, visible when the door is open",
          "Not calculated"
        ]
      ]
    },
    "extras": [
      {
        "heading": "Model number or serial number?",
        "body": "They answer different questions. The model number identifies the design and is what you need for parts and manuals. In Whirlpool\u2019s front-load dryer manual one letter of the model number is the year of introduction (H = 2018), and the side-by-side refrigerator manual uses the same idea (F = 2016 through J = 2019). That letter says when the model was launched. A model introduced in 2018 can be built for several years afterwards, so read the build date from the serial number."
      },
      {
        "heading": "Refrigerator, range or microwave serial not accepted?",
        "body": "That is deliberate. The serial layouts above are printed in manuals for specific laundry, dishwasher and oven products. No Whirlpool document has been found that prints the serial layout for refrigerators, ranges or microwaves, so this page does not borrow the laundry rule for them. Copy the full model and serial from the label location in the table and ask Whirlpool for the manufacture date."
      },
      {
        "heading": "Checking Whirlpool warranty",
        "body": "A manufacture date is not a warranty answer. Coverage normally runs from the purchase date, so keep the receipt with the label photo.",
        "link": {
          "href": "/blog/whirlpool-warranty-check/",
          "label": "How to check Whirlpool warranty status"
        }
      }
    ]
  },
  "bosch": {
    "title": "Bosch: enter the FD date, not the model",
    "format": "FD followed by four date digits",
    "example": "FD9708",
    "meaning": "August 2017 for the documented four-digit offset format.",
    "scope": "The four-digit FD field is separate from the E-Nr model and the longer production/serial identifier. This tool supports year offsets 20\u201399 (1940\u20132019); newer rollover codes and longer FD values require Bosch confirmation.",
    "pitfalls": [
      "FD 89 means 2009 in this offset system, not 1989.",
      "Copy the E-Nr including its slash suffix for parts or service, but do not put it in the FD date field.",
      "A missing or damaged FD field cannot be reconstructed from the model name alone."
    ],
    "sources": [
      {
        "title": "Bosch manufacturer information: FD year offset",
        "url": "https://media3.bosch-home.com/Documents/8001015234_A.pdf"
      },
      {
        "title": "Bosch dryer identification and service information",
        "url": "https://media3.bosch-home.com/Documents/9001883723_A.pdf"
      }
    ]
  },
  "speed-queen": {
    "title": "Speed Queen: numeric manufacture month",
    "format": "YYMM + six sequence digits",
    "example": "1505000001",
    "meaning": "May 2015.",
    "scope": "Applies to the documented ten-digit numeric Alliance format. Other Alliance equipment can use trailing year/month letters; those formats are outside this calculator.",
    "pitfalls": [
      "Digits three and four in this numeric format are a month, not a week.",
      "Commercial equipment may use a different serial layout. Match the manual before interpreting a date.",
      "Keep the invoice separately: production month does not establish purchase date."
    ],
    "sources": [
      {
        "title": "Alliance tumble-dryer manual: manufacturing date",
        "url": "https://docs.alliancelaundry.com/tech_pdf/production/70457901en.pdf"
      },
      {
        "title": "Alliance alternative trailing-letter format",
        "url": "https://docs.alliancelaundry.com/tech_pdf/production/D1599EN.pdf"
      }
    ]
  },
  "trane": {
    "title": "Trane / American Standard: identify the serial era first",
    "format": "Several date-code eras; model confirmation required",
    "example": "",
    "meaning": "No automatic date is assigned on this site for this family.",
    "scope": "Trane publishes a light-commercial date-code guide. That guide is not a universal decoder for every residential unit, compressor or American Standard model.",
    "pitfalls": [
      "An initial letter may represent a particular year rather than a whole decade. The former decade-letter calculator was removed.",
      "Separate the whole-unit label from compressor and motor labels.",
      "Check whether the equipment is residential or light commercial before choosing a chart."
    ],
    "sources": [
      {
        "title": "Trane light-commercial serial date-code guide",
        "url": "https://support.trane.com/hc/en-us/articles/44514808922893-How-to-read-a-Light-Commercial-Unit-Serial-Number-Date-Code"
      }
    ]
  },
  "york": {
    "title": "York / Coleman / Luxaire / Champion: match the product era",
    "format": "Legacy and later layouts differ",
    "example": "",
    "meaning": "Manufacturer confirmation is required for an exact date.",
    "scope": "A Johnson Controls legacy rooftop guide documents a month in the second character and a year in the third. This does not justify applying a made-up decade rule to newer residential systems.",
    "pitfalls": [
      "Record all letters before searching for a year: the same character can occupy a different role in a different generation.",
      "Do not use ICP date charts for York equipment.",
      "If the installation invoice names a replacement outdoor unit, do not assume the indoor equipment was replaced at the same time."
    ],
    "sources": [
      {
        "title": "Johnson Controls legacy rooftop serial/date table",
        "url": "https://docs.johnsoncontrols.com/bas/api/khub/documents/ZSP_TqV5fFiIchP9SWUj1Q/content"
      },
      {
        "title": "York warranty and registration resources",
        "url": "https://www.york.com/residential-equipment/warranty-and-registration/warranties"
      }
    ]
  },
  "samsung": {
    "title": "Samsung: use the product label and model-specific support",
    "format": "Product-dependent serial formats",
    "example": "",
    "meaning": "No universal year/month positions are asserted here.",
    "scope": "A Galaxy phone, television and refrigerator do not necessarily use the same date-code positions. Use the appliance model and country of sale to obtain a reliable date from Samsung.",
    "pitfalls": [
      "On refrigerators, check the inside label and any exterior label; keep the complete model suffix.",
      "Do not apply a phone IMEI or mobile-device date guide to kitchen equipment.",
      "A warranty record may show purchase coverage; ask separately for the manufacture month if that is the fact you need."
    ],
    "sources": [
      {
        "title": "Samsung appliance label locator",
        "url": "https://www.samsung.com/ca/support/home-appliances/find-the-model-and-serial-numbers-for-your-samsung-device/"
      },
      {
        "title": "Samsung registered-product support",
        "url": "https://www.samsung.com/us/support/shop/products/"
      },
      {
        "title": "Samsung range model and serial locations",
        "url": "https://www.samsung.com/ca/support/home-appliances/finding-the-model-and-serial-numbers-of-your-samsung-range/"
      }
    ]
  },
  "frigidaire": {
    "title": "Frigidaire / Electrolux: preserve the complete identifier",
    "format": "Model and serial together; format depends on product",
    "example": "",
    "meaning": "No date is guessed from a partial numeric substring.",
    "scope": "Record the full model, serial and any product/PNC identifier. Electrolux products sold in different markets need their corresponding support documentation.",
    "pitfalls": [
      "For a refrigerator, the compartment label is more useful than a number on a replacement component.",
      "A two-letter prefix does not prove that the next two characters are a year.",
      "When comparing a used appliance, ask for a readable full-label photo rather than an age stated by a seller."
    ],
    "sources": [
      {
        "title": "Frigidaire appliance label locations",
        "url": "https://owner.frigidaire.com/support-articles/article/1858491-where-can-i-find-my-model-and-serial-number-"
      },
      {
        "title": "Electrolux registration: model, product code and serial",
        "url": "https://ew-registration.electrolux.com/Registration/?code=AEG-GB"
      },
      {
        "title": "Electrolux support: how old is my appliance (European serial format)",
        "url": "https://www.support.emea.electrolux.com/en-uk/Frequently_Asked_Questions/How_old_is_my_appliance"
      }
    ]
  },
  "maytag": {
    "title": "Maytag: documented for Whirlpool-built front-load laundry",
    "format": "Plant letter + year digit + two-digit week + five sequence digits",
    "example": "M82510000",
    "meaning": "M = Marion, OH; 8 = 2018 in the 2019 manual; week 25.",
    "scope": "Whirlpool\u2019s service manuals for 27-inch front-load dryers and washers cover both Whirlpool and Maytag models and print one serial layout for them. This page calculates a date for those two layouts only: M-prefix dryers and C-prefix washers. Other Maytag appliances, and Maytag products made before Whirlpool-format serials, are not calculated.",
    "pitfalls": [
      "The model number tells you the brand: in these manuals a model starting with M is Maytag and W is Whirlpool. The M at the start of a dryer serial is the Marion plant, not the brand.",
      "A year digit repeats every ten years. The manuals give 8 = 2018 and 9 = 2019; the same digit on an older machine is ten years earlier.",
      "Maytag\u2019s own 2006 front-load washer manual asks for model, manufacturing number and serial but gives no date layout. Do not apply the plant + year + week rule to a serial that does not have that shape.",
      "A month-letter chart copied from another site is not a Maytag document. If your serial ends in two letters or has a different length, ask Maytag with the full model and serial."
    ],
    "products": {
      "heading": "Which Maytag appliances this covers",
      "intro": "The prefix and year codes are from the Whirlpool & Maytag manuals in the references. Label locations are from Whirlpool Product Help, which serves Maytag owners as well.",
      "columns": [
        "Appliance",
        "Serial prefix in the manual",
        "Where the label is",
        "On this page"
      ],
      "rows": [
        [
          "Front-load dryer (27-inch)",
          "M = Marion, OH. Example M 8 25 10000: 2018, week 25",
          "Inside the dryer door, on the rim of the opening",
          "Calculated"
        ],
        [
          "Front-load washer (27-inch)",
          "C = Clyde, OH. Example C 8 25 10000: 2018, week 25",
          "Inside the washer door, on the rim of the opening",
          "Calculated"
        ],
        [
          "Refrigerator",
          "Whirlpool\u2019s side-by-side manual covers Maytag models but explains the model number only",
          "Side-by-side: inside, right-hand side",
          "Not calculated"
        ],
        [
          "Dishwasher, range, microwave, top-load washer",
          "No manufacturer document naming Maytag found",
          "See the label, then ask Maytag",
          "Not calculated"
        ]
      ]
    },
    "extras": [
      {
        "heading": "Older Maytag appliances",
        "body": "Maytag became part of Whirlpool Corporation in 2006, and a Maytag appliance built before then may not follow the Whirlpool layout. The only Maytag-issued manual found on maytag.com for that period, a 2006 front-load washer manual, does not explain its serial number. Until a Maytag document for the older layout is found, this page gives no date for it."
      }
    ],
    "sources": [
      {
        "title": "Whirlpool & Maytag 27-inch front-load dryers, service manual W11169659: serial nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201906/service-manual-w11169659.pdf"
      },
      {
        "title": "Whirlpool & Maytag 27-inch front-load washers, service manual W11169652: serial nomenclature",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201905/service-manual-w11169652-reva-27in-front-load-washers.pdf"
      },
      {
        "title": "Maytag front-load washer service manual 16026186 (2006): label location, no date layout",
        "url": "https://www.maytag.com/content/dam/global/documents/201602/servicemanual-16026186.pdf"
      },
      {
        "title": "Whirlpool side-by-side refrigerators, service manual W11296289 (covers Maytag; model nomenclature only)",
        "url": "https://whirlpool.com/content/dam/global/documents/202403/Service-Manual-W11296289-Side-X-Side-Refrigerator.pdf"
      },
      {
        "title": "Whirlpool Product Help: where the model and serial label is located",
        "url": "https://producthelp.whirlpool.com/FAQ/Where_is_my_Model_and_Serial_Number_Located%253F"
      }
    ]
  },
  "daikin": {
    "title": "Daikin: the first four digits are year and month",
    "format": "YYMM + six sequence digits",
    "example": "2112123456",
    "meaning": "December 2021. Daikin\u2019s warranty certificates use 2112 as their example.",
    "scope": "Daikin\u2019s North American warranty certificates state that the first four digits of the serial number are the manufacture date as YYMM. This page applies that rule to ten-digit numeric serials only. It has not been checked against Daikin equipment sold outside North America.",
    "pitfalls": [
      "Digits three and four are a month. A value above 12 is a mismatch, not a week.",
      "Daikin uses the manufacture date as a fallback: the certificates say that when the installation date cannot be verified, coverage is counted from three months after manufacture. The serial date is therefore not the installation date.",
      "Use the serial on the unit\u2019s rating plate. Compressors, motors and boards carry their own numbers.",
      "Indoor and outdoor units have separate serials and can have different dates."
    ],
    "products": {
      "heading": "Daikin documents that state the YYMM rule",
      "intro": "Each row is a Daikin warranty certificate that prints the rule. The example is the one in that certificate.",
      "columns": [
        "Product family",
        "Models named",
        "Example in the certificate",
        "On this page"
      ],
      "rows": [
        [
          "Residential gas furnaces",
          "DD80, DD96, DD97, DR80, DR92, DR96, DR97 series",
          "2610 = October 2026",
          "Calculated"
        ],
        [
          "Residential air conditioners and heat pumps",
          "DX13 series",
          "2112 = December 2021",
          "Calculated"
        ],
        [
          "VRV systems",
          "REYQ, RXYQ, RXLQ, RXTQ and related series",
          "2112 = December 2021",
          "Calculated when the serial is ten digits"
        ]
      ]
    },
    "extras": [
      {
        "heading": "Why Daikin and Goodman share a format",
        "body": "Goodman\u2019s warranty documents describe the same YYMM start to the serial that Daikin\u2019s do. If the label says Goodman or Amana, use that page; it carries the Goodman references.",
        "link": {
          "href": "/goodman-serial-number-decoder/",
          "label": "Goodman and Amana HVAC serial guide"
        }
      }
    ],
    "sources": [
      {
        "title": "Daikin furnace limited warranty PWDFURNTTS: manufacture date from serial",
        "url": "https://daikincomfort.com/docs/default-source/general/warranty-certificates/pwdfurntts.pdf"
      },
      {
        "title": "Daikin DX13 limited warranty PWDACHPHTWZB: manufacture date from serial",
        "url": "https://daikincomfort.com/docs/default-source/dx13/pwdachphtwzb.pdf"
      },
      {
        "title": "Daikin VRV limited warranty PWDVRVSEOK: manufacture date from serial",
        "url": "https://daikinac.com/docs/default-source/w-series-vrv/pwdvrvseok.pdf"
      }
    ]
  },
  "bryant": {
    "title": "Bryant: week, year, plant letter, sequence",
    "format": "WWYY + manufacturing-location letter + five sequence digits",
    "example": "3112U12345",
    "meaning": "Week 31 of 2012; U is the manufacturing location. This is the example in Bryant\u2019s 548J supplement.",
    "scope": "Bryant\u2019s 548J rooftop heat pump documents print a ten-position serial: positions 1 and 2 are the fiscal week, 3 and 4 the year, 5 the manufacturing location and 6 to 10 the sequence. This page applies that layout to ten-character Bryant serials. Older Bryant labels with a different length are not calculated.",
    "pitfalls": [
      "The week is a fiscal-calendar week. Do not convert it to an exact month or day.",
      "Position 5 is where the unit was built. It is not a year letter.",
      "Bryant used that same supplement to tell installers which document applied: units with a serial starting 3112 or higher. The first four digits are meant to be read as a date.",
      "Record the outdoor unit and the furnace or fan coil separately; they are often replaced at different times."
    ],
    "extras": [
      {
        "heading": "Bryant and Carrier",
        "body": "Bryant equipment is documented on the same technical library as Carrier, and Carrier\u2019s own manuals show the same week-then-year start to the serial. The Carrier page has the Carrier references and worked cases.",
        "link": {
          "href": "/carrier-serial-number-decoder/",
          "label": "Carrier serial guide"
        }
      }
    ],
    "sources": [
      {
        "title": "Bryant 548J electrical data supplement SS548J-04: serial number nomenclature",
        "url": "https://www.shareddocs.com/hvac/docs/1009/Public/0A/SS548J-04.pdf"
      },
      {
        "title": "Carrier 38AU serial nomenclature, figure 2",
        "url": "https://www.shareddocs.com/hvac/docs/1009/Public/01/38AU-12SI.pdf"
      }
    ]
  },
  "model-specific": {
    "title": "Kitchen and laundry brands: establish the model family",
    "format": "Model-specific support required",
    "example": "",
    "meaning": "No automatic date is assigned without a verified format.",
    "scope": "KitchenAid, JennAir, Roper and Amana appliance histories include different product families. Kenmore also uses products made by different manufacturers. Shared branding alone cannot identify the date rule.",
    "pitfalls": [
      "Keep the model number and any prefix or suffix with the serial when requesting manufacturer help.",
      "Amana HVAC and Amana Appliances have separate guides on this site; do not interchange them.",
      "Use the actual product manual, not the visual similarity of the serial, to select a numeric-year or letter-year scheme."
    ],
    "sources": [
      {
        "title": "Whirlpool example showing a numeric-year layout",
        "url": "https://www.whirlpool.com/content/dam/global/documents/201809/service-manual-w11174422-whirlpool-smart-wall-ovens.pdf"
      }
    ]
  }
}
export const guideFamilies:Record<BrandKey,string> = {
  "carrier": "carrier",
  "bryant": "bryant",
  "payne": "carrier",
  "goodman": "goodman",
  "amana-hvac": "goodman",
  "daikin": "daikin",
  "lennox": "lennox",
  "heil": "icp",
  "comfortmaker": "icp",
  "tempstar": "icp",
  "keeprite": "icp",
  "rheem": "rheem",
  "ruud": "rheem",
  "ge": "ge",
  "lg": "lg",
  "whirlpool": "whirlpool",
  "maytag": "maytag",
  "bosch": "bosch",
  "speed-queen": "speed-queen",
  "trane": "trane",
  "american-standard": "trane",
  "york": "york",
  "coleman": "york",
  "luxaire": "york",
  "champion-hvac": "york",
  "samsung": "samsung",
  "frigidaire": "frigidaire",
  "electrolux": "frigidaire",
  "kitchenaid": "model-specific",
  "jennair": "model-specific",
  "roper": "model-specific",
  "amana": "model-specific",
  "kenmore": "model-specific"
}
export function getGuide(key:BrandKey){return guides[guideFamilies[key]]}

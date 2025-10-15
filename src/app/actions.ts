'use server';

import { answerQuestionAboutEnvironment } from '@/ai/flows/answer-question-about-environment';
import { processVoiceCommand } from '@/ai/flows/process-voice-command';
import { summarizeTextFromImage } from '@/ai/flows/summarize-text-from-image';
import {
  desktopAssistant,
  type DesktopAssistantInput,
} from '@/ai/flows/desktop-assistant';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function detectObstacles() {
  try {
    // Simulate different obstacle scenarios for demo purposes
    const scenarios = [
      {
        obstacle: "Pothole",
        distance: "2 meters",
        direction: "directly ahead",
        instruction: "Stop immediately. Large pothole directly in your path. Step 3 feet to your right to avoid it."
      },
      {
        obstacle: "Construction barrier",
        distance: "5 meters", 
        direction: "ahead and to the left",
        instruction: "Construction barrier detected ahead. Continue straight for 10 more steps, then turn right to navigate around it."
      },
      {
        obstacle: "Low hanging branch",
        distance: "1.5 meters",
        direction: "overhead",
        instruction: "Caution: Low hanging branch at head height. Duck down slightly or take an alternative path to your left."
      },
      {
        obstacle: "Wet surface",
        distance: "3 meters",
        direction: "ahead",
        instruction: "Slippery wet surface detected. Proceed with caution, take smaller steps, and consider using handrails if available."
      },
      {
        obstacle: "Parked vehicle",
        distance: "4 meters",
        direction: "to your right",
        instruction: "Vehicle parked on the sidewalk. Move to your left to continue on the clear path."
      }
    ];

    // Randomly select a scenario for demo
    const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return { 
      success: true, 
      data: `${randomScenario.instruction} (Obstacle: ${randomScenario.obstacle} at ${randomScenario.distance} ${randomScenario.direction})`
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to detect obstacles.' };
  }
}

export async function readScannedText() {
  try {
    // Simulate different document types for demo purposes
    const documentTypes = [
      {
        type: "Restaurant Menu",
        content: `RESTAURANT MENU

APPETIZERS
- Caesar Salad - $8.99
- Buffalo Wings (6 pieces) - $7.99
- Mozzarella Sticks - $6.99

MAIN COURSES
- Grilled Chicken Breast - $15.99
- Beef Burger with Fries - $12.99
- Pasta Carbonara - $13.99
- Fish and Chips - $14.99

DESSERTS
- Chocolate Cake - $5.99
- Ice Cream (Vanilla/Chocolate) - $3.99
- Apple Pie - $4.99

BEVERAGES
- Coffee - $2.99
- Soft Drinks - $2.49
- Fresh Juice - $3.99`
      },
      {
        type: "Street Sign",
        content: `STREET SIGN

MAIN STREET
SPEED LIMIT 25 MPH
SCHOOL ZONE
MONDAY - FRIDAY
7:00 AM - 4:00 PM

NO PARKING
8:00 AM - 6:00 PM
EXCEPT SUNDAYS`
      },
      {
        type: "Product Label",
        content: `PRODUCT LABEL

ORGANIC WHOLE MILK
1 Gallon (3.78 Liters)
Expires: 12/15/2024
Store in refrigerator
Keep refrigerated at 40°F or below

Ingredients: Organic Grade A Milk
Nutrition Facts per 1 cup (240ml):
Calories: 150
Total Fat: 8g
Protein: 8g
Calcium: 30% Daily Value`
      },
      {
        type: "Book Page",
        content: `CHAPTER 3: THE JOURNEY BEGINS

The morning sun cast long shadows across the cobblestone street as Sarah stepped out of her apartment building. She had been planning this journey for months, and now the day had finally arrived.

Her backpack contained everything she needed: a change of clothes, some snacks, her camera, and most importantly, her grandmother's old map. The map was worn and faded, but the route to the hidden garden was still clearly marked.

Sarah took a deep breath and began walking toward the train station. The city was just waking up, and she could hear the distant sound of traffic and the occasional bird singing in the trees that lined the sidewalk.`
      },
      {
        type: "Medical Prescription",
        content: `MEDICAL PRESCRIPTION

Patient: John Smith
Date: 12/01/2024
Doctor: Dr. Emily Johnson

Rx: Amoxicillin 500mg
Take 1 capsule by mouth every 8 hours
Duration: 7 days
Take with food

Refills: 0
Pharmacy: City Health Pharmacy
Phone: (555) 123-4567

Instructions: Complete the full course even if you feel better. Do not share this medication with others.`
      }
    ];

    // Randomly select a document type for demo
    const randomDocument = documentTypes[Math.floor(Math.random() * documentTypes.length)];
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    return { 
      success: true, 
      data: `Document Type: ${randomDocument.type}\n\n${randomDocument.content}`
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to read text.' };
  }
}

export async function getNavigationDirections(destination: string) {
  try {
    // Simulate different navigation scenarios based on destination
    const navigationScenarios: Record<string, string[]> = {
      'grocery store': [
        'Walk straight for 30 meters to the corner.',
        'Turn right onto Oak Street.',
        'Continue for 150 meters past the pharmacy.',
        'Turn left at the traffic light onto Market Avenue.',
        'Walk 80 meters. The grocery store entrance is on your right.',
        'You have arrived at the grocery store.'
      ],
      'library': [
        'Walk straight for 50 meters to the main intersection.',
        'Turn left onto University Boulevard.',
        'Continue for 200 meters past the coffee shop.',
        'Turn right onto Knowledge Lane.',
        'Walk 60 meters. The library is the large building on your left.',
        'You have arrived at the public library.'
      ],
      'pharmacy': [
        'Walk straight for 25 meters.',
        'Turn right onto Health Street.',
        'Continue for 100 meters.',
        'The pharmacy is the second building on your right with the green sign.',
        'You have arrived at the pharmacy.'
      ],
      'bank': [
        'Walk straight for 40 meters to the corner.',
        'Turn left onto Financial District.',
        'Continue for 120 meters past the post office.',
        'Turn right onto Money Street.',
        'Walk 50 meters. The bank is the glass building on your left.',
        'You have arrived at the bank.'
      ],
      'restaurant': [
        'Walk straight for 35 meters.',
        'Turn right onto Food Court Avenue.',
        'Continue for 90 meters.',
        'Turn left at the fountain onto Dining Street.',
        'Walk 70 meters. The restaurant is on your right with outdoor seating.',
        'You have arrived at the restaurant.'
      ],
      'hospital': [
        'Walk straight for 60 meters to the major intersection.',
        'Turn left onto Medical Center Drive.',
        'Continue for 300 meters past the parking garage.',
        'Turn right onto Emergency Lane.',
        'Walk 100 meters. The hospital main entrance is the large building ahead.',
        'You have arrived at the hospital.'
      ]
    };

    // Find matching scenario or use default
    const lowerDestination = destination.toLowerCase();
    let steps = navigationScenarios[lowerDestination];
    
    if (!steps) {
      // Check for partial matches
      for (const [key, value] of Object.entries(navigationScenarios)) {
        if (lowerDestination.includes(key) || key.includes(lowerDestination)) {
          steps = value;
          break;
        }
      }
    }
    
    // Default generic directions if no match found
    if (!steps) {
      steps = [
        'Walk straight for 50 meters to the corner.',
        'Turn left at the intersection.',
        'Continue for 200 meters.',
        'Turn right at the next intersection.',
        'Walk 100 meters. Your destination will be on the right.',
        'You have arrived at your destination.'
      ];
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    return {
      success: true,
      data: {
        destination,
        steps,
      },
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get navigation directions.' };
  }
}

export async function processGeneralCommand(command: string) {
  try {
    const result = await processVoiceCommand({
      command,
      availableFunctions: [
        'navigateTo: Navigate to a specific destination (e.g., "Navigate to the library")',
        'readText: Open the text reading feature to scan a document',
        'detectObstacles: Scan the immediate surroundings for obstacles',
        'emergencySOS: Activate the emergency SOS feature',
        'desktopAssistant: Control the desktop with voice commands',
      ],
    });
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to process voice command.' };
  }
}

export async function sendEmergencyAlert() {
  try {
    // Simulate emergency alert scenarios
    const emergencyScenarios = [
      {
        type: "Medical Emergency",
        message: "Medical emergency alert sent. Your location has been shared with emergency contacts and local medical services.",
        contacts: ["Emergency Contact 1", "Emergency Contact 2", "Local Medical Services"],
        location: "Current GPS location shared"
      },
      {
        type: "Safety Concern",
        message: "Safety alert activated. Your trusted contacts have been notified of your location and situation.",
        contacts: ["Family Member", "Close Friend", "Neighbor"],
        location: "Live location tracking enabled"
      },
      {
        type: "Navigation Emergency",
        message: "Navigation emergency alert sent. Help is on the way to your current location.",
        contacts: ["Emergency Services", "Trusted Contact", "Local Assistance"],
        location: "Precise location coordinates shared"
      }
    ];

    // Randomly select an emergency scenario
    const randomScenario = emergencyScenarios[Math.floor(Math.random() * emergencyScenarios.length)];
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { 
      success: true, 
      data: {
        type: randomScenario.type,
        message: randomScenario.message,
        contacts: randomScenario.contacts,
        location: randomScenario.location,
        timestamp: new Date().toISOString()
      }
    };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to send emergency alert.' };
  }
}

export async function runDesktopAssistant(input: DesktopAssistantInput) {
  try {
    // Simulate realistic desktop assistant responses for demo
    const command = input.command.toLowerCase();
    const language = input.language;
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    let result: DesktopAssistantOutput;
    
    if (command.includes('chrome') || command.includes('browser')) {
      result = {
        action: 'open_app',
        parameters: { appName: 'Google Chrome' },
        spokenResponse: language === 'hi' ? 'Google Chrome khol raha hun.' : 
                       language === 'ur' ? 'Google Chrome khol raha hun.' : 
                       'Opening Google Chrome.'
      };
    } else if (command.includes('youtube') || command.includes('video')) {
      result = {
        action: 'search_web',
        parameters: { query: command.replace(/youtube|video|search/gi, '').trim(), engine: 'youtube' },
        spokenResponse: language === 'hi' ? 'YouTube par search kar raha hun.' : 
                       language === 'ur' ? 'YouTube par search kar raha hun.' : 
                       'Searching YouTube for your query.'
      };
    } else if (command.includes('google') || command.includes('search')) {
      result = {
        action: 'search_web',
        parameters: { query: command.replace(/google|search/gi, '').trim(), engine: 'google' },
        spokenResponse: language === 'hi' ? 'Google par search kar raha hun.' : 
                       language === 'ur' ? 'Google par search kar raha hun.' : 
                       'Searching Google for your query.'
      };
    } else if (command.includes('word') || command.includes('document')) {
      result = {
        action: 'create_document',
        parameters: { docType: 'word', content: 'New document created' },
        spokenResponse: language === 'hi' ? 'Word document bana raha hun.' : 
                       language === 'ur' ? 'Word document bana raha hun.' : 
                       'Creating a new Word document.'
      };
    } else if (command.includes('email') || command.includes('mail')) {
      result = {
        action: 'create_document',
        parameters: { docType: 'email', content: 'New email draft' },
        spokenResponse: language === 'hi' ? 'Email draft bana raha hun.' : 
                       language === 'ur' ? 'Email draft bana raha hun.' : 
                       'Creating a new email draft.'
      };
    } else if (command.includes('volume') || command.includes('sound')) {
      const volumeAction = command.includes('up') || command.includes('increase') ? 'up' : 
                          command.includes('down') || command.includes('decrease') ? 'down' : 'up';
      result = {
        action: 'system_control',
        parameters: { setting: 'volume', value: volumeAction },
        spokenResponse: language === 'hi' ? `Volume ${volumeAction} kar raha hun.` : 
                       language === 'ur' ? `Volume ${volumeAction} kar raha hun.` : 
                       `Turning volume ${volumeAction}.`
      };
    } else if (command.includes('wifi') || command.includes('internet')) {
      const wifiAction = command.includes('on') || command.includes('enable') ? 'on' : 'off';
      result = {
        action: 'system_control',
        parameters: { setting: 'wifi', value: wifiAction },
        spokenResponse: language === 'hi' ? `WiFi ${wifiAction} kar raha hun.` : 
                       language === 'ur' ? `WiFi ${wifiAction} kar raha hun.` : 
                       `Turning WiFi ${wifiAction}.`
      };
    } else if (command.includes('read') || command.includes('screen')) {
      result = {
        action: 'read_screen',
        parameters: {},
        spokenResponse: language === 'hi' ? 'Screen content padh raha hun.' : 
                       language === 'ur' ? 'Screen content padh raha hun.' : 
                       'Reading the current screen content.'
      };
    } else if (command.includes('inbox') || command.includes('email')) {
      result = {
        action: 'check_inbox',
        parameters: {},
        spokenResponse: language === 'hi' ? 'Email inbox check kar raha hun.' : 
                       language === 'ur' ? 'Email inbox check kar raha hun.' : 
                       'Checking your email inbox.'
      };
    } else {
      // Default response for unrecognized commands
      result = {
        action: 'search_web',
        parameters: { query: command, engine: 'google' },
        spokenResponse: language === 'hi' ? 'Aapke command ke liye Google search kar raha hun.' : 
                       language === 'ur' ? 'Aapke command ke liye Google search kar raha hun.' : 
                       'I\'ll search Google for your request.'
      };
    }
    
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to process desktop command.' };
  }
}

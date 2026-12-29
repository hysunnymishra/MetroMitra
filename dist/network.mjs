// Passenger stops in geographic order. Repeated endpoints close a ring.
// See NETWORK.md for sources, segment boundaries and service caveats.
export const corridors = {
  'Red': 'Shaheed Sthal (New Bus Adda)|Hindon River|Arthala|Mohan Nagar|Shyam Park|Major Mohit Sharma Rajendra Nagar|Raj Bagh|Shaheed Nagar|Dilshad Garden|Jhilmil|Mansarovar Park|Shahdara|Welcome|Seelampur|Shastri Park|Kashmere Gate|Tis Hazari|Pulbangash|Pratap Nagar|Shastri Nagar|Inderlok|Kanhaiya Nagar|Keshav Puram|Netaji Subhash Place|Kohat Enclave|Madhuban Chowk|Rohini|Dr. Baba Saheb Ambedkar Hospital|Rithala'.split('|'),
  'Yellow': 'Samaypur Badli|Rohini Sector 18, 19|Haiderpur Badli Mor|Jahangirpuri|Adarsh Nagar|Azadpur|Model Town|Guru Teg Bahadur Nagar|Vishwavidyalaya|Vidhan Sabha|Civil Lines|Kashmere Gate|Chandni Chowk|Chawri Bazar|New Delhi|Rajiv Chowk|Patel Chowk|Central Secretariat|Seva Teerth|Lok Kalyan Marg|Jor Bagh|Dilli Haat INA|AIIMS|Green Park|Hauz Khas|Malviya Nagar|Saket|Qutub Minar|Chhatarpur|Sultanpur|Ghitorni|Arjan Garh|Guru Dronacharya|Sikanderpur|M.G. Road|IFFCO Chowk|Millennium City Centre Gurugram'.split('|'),
  'Blue': 'Dwarka Sector 21|Dwarka Sector 8|Dwarka Sector 9|Dwarka Sector 10|Dwarka Sector 11|Dwarka Sector 12|Dwarka Sector 13|Dwarka Sector 14|Dwarka-Kakrola|Dwarka Mor|Nawada|Uttam Nagar West|Uttam Nagar East|Janakpuri West|Janakpuri East|Tilak Nagar|Subhash Nagar|Tagore Garden|Rajouri Garden|Ramesh Nagar|Moti Nagar|Kirti Nagar|Shadipur|Patel Nagar|Rajendra Place|Karol Bagh|Jhandewalan|Ramakrishna Ashram Marg|Rajiv Chowk|Barakhamba Road|Mandi House|Supreme Court|Indraprastha|Yamuna Bank|Akshardham|Mayur Vihar-I|Mayur Vihar Extension|New Ashok Nagar|Noida Sector 15|Noida Sector 16|Noida Sector 18|Botanical Garden|Golf Course|Noida City Centre|Noida Sector 34|Noida Sector 52|Noida Sector 61|Noida Sector 59|Noida Sector 62|Noida Electronic City'.split('|'),
  'Blue · Vaishali': 'Yamuna Bank|Laxmi Nagar|Nirman Vihar|Preet Vihar|Karkarduma|Anand Vihar ISBT|Kaushambi|Vaishali'.split('|'),
  'Green': 'Kirti Nagar|Satguru Ram Singh Marg|Ashok Park Main|Punjabi Bagh|Punjabi Bagh West|Shivaji Park|Madipur|Paschim Vihar East|Paschim Vihar West|Peeragarhi|Udyog Nagar|Maharaja Surajmal Stadium|Nangloi|Nangloi Railway Station|Rajdhani Park|Mundka|Mundka Industrial Area (MIA)|Ghevra|Tikri Kalan|Tikri Border|Pandit Shree Ram Sharma|Bahadurgarh City|Brig. Hoshiar Singh'.split('|'),
  'Green · Inderlok': 'Inderlok|Ashok Park Main'.split('|'),
  'Violet': 'Kashmere Gate|Lal Quila|Jama Masjid|Delhi Gate|ITO|Mandi House|Janpath|Central Secretariat|Khan Market|JLN Stadium|Jangpura|Lajpat Nagar|Moolchand|Kailash Colony|Nehru Place|Kalkaji Mandir|Govind Puri|Harkesh Nagar Okhla|Jasola-Apollo|Sarita Vihar|Mohan Estate|Tughlakabad|Badarpur Border|Sarai|NHPC Chowk|Mewala Maharajpur|Sector 28|Badkal Mor|Old Faridabad|Neelam Chowk Ajronda|Bata Chowk|Escorts Mujesar|Sant Surdas (Sihi)|Raja Nahar Singh (Ballabhgarh)'.split('|'),
  'Pink · Ring': 'Majlis Park|Burari|Jharoda Majra|Jagatpur-Wazirabad|Nanaksar - Sonia Vihar|Khajuri Khas|Bhajanpura|Yamuna Vihar|Maujpur-Babarpur|Jafrabad|Welcome|East Azad Nagar|Krishna Nagar|Karkarduma Court|Karkarduma|Anand Vihar ISBT|I.P. Extension|Mandawali - West Vinod Nagar|East Vinod Nagar-Mayur Vihar-II|Trilokpuri-Sanjay Lake|Shri Ram Mandir Mayur Vihar|Mayur Vihar-I|Sarai Kale Khan - Nizamuddin|Ashram|Vinobapuri|Lajpat Nagar|South Extension|Dilli Haat INA|Sarojini Nagar|Bhikaji Cama Place|Sir M. Vishweshwaraiah Moti Bagh|Durgabai Deshmukh South Campus|Delhi Cantt.|Naraina Vihar|Mayapuri|Rajouri Garden|ESI-Basaidarapur|Punjabi Bagh West|Shakurpur|Netaji Subhash Place|Shalimar Bagh|Azadpur|Majlis Park'.split('|'),
  'Pink · Shiv Vihar': 'Maujpur-Babarpur|Gokulpuri|Johri Enclave|Shiv Vihar'.split('|'),
  'Magenta': 'Krishna Park Extension|Janakpuri West|Dabri Mor - Janakpuri South|Dashrathpuri|Palam|Sadar Bazar Cantonment|Terminal 1-IGI Airport|Shankar Vihar|Vasant Vihar|Munirka|R.K. Puram|IIT|Hauz Khas|Panchsheel Park|Chirag Delhi|Greater Kailash|Nehru Enclave|Kalkaji Mandir|Okhla NSIC|Sukhdev Vihar|Jamia Millia Islamia|Okhla Vihar|Jasola Vihar Shaheen Bagh|Kalindi Kunj|Okhla Bird Sanctuary|Botanical Garden'.split('|'),
  'Magenta · North': 'Majlis Park|Bhalaswa|Haiderpur Badli Mor|Haiderpur Village|Uttari Pitampura - Prashant Vihar|Madhuban Chowk|Deepali Chowk'.split('|'),
  'Grey': 'Dwarka-Kakrola|Nangli|Najafgarh|Dhansa Bus Stand'.split('|'),
  'Airport Express': 'New Delhi|Shivaji Stadium|Dhaula Kuan|Delhi Aerocity|Airport (T-3)|Dwarka Sector 21|Yashobhoomi Dwarka Sector 25'.split('|'),
  'Rapid Metro': 'Sector 55-56|Sector 54 Chowk|Sector 53-54|Sector 42-43|Phase 1|Sikanderpur|Phase 2'.split('|'),
  'Rapid Metro · Loop': 'Phase 2|Belvedere Towers|Cyber City|Moulsari Avenue|Phase 3|Phase 2'.split('|'),
  'Aqua': 'Noida Sector 51|Noida Sector 50|Noida Sector 76|Noida Sector 101|Noida Sector 81|NSEZ|Noida Sector 83|Noida Sector 137|Noida Sector 142|Noida Sector 143|Noida Sector 144|Noida Sector 145|Noida Sector 146|Noida Sector 147|Noida Sector 148|Knowledge Park II|Pari Chowk|Alpha 1|Delta 1|GNIDA Office|Depot Station'.split('|'),
}
export const walks = [
  ['Noida Sector 52','Noida Sector 51','Noida skywalk'],
  ['Dhaula Kuan','Durgabai Deshmukh South Campus','Footbridge']
]
export const stations = [...new Set(Object.values(corridors).flat())].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
export const stationLines = Object.fromEntries(stations.map(n=>[n, [...new Set(
  Object.entries(corridors).filter(([,seq])=>seq.includes(n)).map(([line])=>line.split(' · ')[0])
)]]))

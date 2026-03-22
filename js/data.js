// ═══════════════════════════════════════════════
//  FOODLINK AI — DATA LAYER
//  Includes ML-powered hunger predictions for 160+ Indian cities
//  Based on NITI Aayog MPI 2023, NFHS-5, Census 2011
// ═══════════════════════════════════════════════

console.log('data.js loaded, defining DATA object...');

// ML Predictions for 160+ Indian Cities/Districts
const ML_PREDICTIONS = [
  // ===== BIHAR - Highest Hunger =====
  { district: 'Araria', state: 'Bihar', lat: 26.1494, lng: 87.4533, hunger_score: 51.7, level: 'Critical', population: 2891000 },
  { district: 'Sitamarhi', state: 'Bihar', lat: 26.5903, lng: 85.4824, hunger_score: 47.8, level: 'Critical', population: 3423000 },
  { district: 'Madhubani', state: 'Bihar', lat: 26.3521, lng: 86.0718, hunger_score: 45.6, level: 'Critical', population: 4484000 },
  { district: 'Katihar', state: 'Bihar', lat: 25.5498, lng: 87.6522, hunger_score: 44.2, level: 'Critical', population: 3071000 },
  { district: 'Purnea', state: 'Bihar', lat: 25.7775, lng: 87.4734, hunger_score: 42.8, level: 'Critical', population: 3273000 },
  { district: 'Darbhanga', state: 'Bihar', lat: 26.1542, lng: 85.8913, hunger_score: 41.5, level: 'Critical', population: 3900000 },
  { district: 'Muzaffarpur', state: 'Bihar', lat: 26.1209, lng: 85.3647, hunger_score: 39.8, level: 'Critical', population: 4806000 },
  { district: 'Samastipur', state: 'Bihar', lat: 25.8608, lng: 85.9204, hunger_score: 38.7, level: 'High', population: 4304000 },
  { district: 'Begusarai', state: 'Bihar', lat: 25.4206, lng: 86.0226, hunger_score: 38.5, level: 'High', population: 2970000 },
  { district: 'Vaishali', state: 'Bihar', lat: 25.6831, lng: 85.3984, hunger_score: 35.6, level: 'High', population: 3495000 },
  { district: 'Bhagalpur', state: 'Bihar', lat: 25.2424, lng: 86.9728, hunger_score: 35.6, level: 'High', population: 3030000 },
  { district: 'Gaya', state: 'Bihar', lat: 24.7955, lng: 85.0076, hunger_score: 34.2, level: 'High', population: 3913000 },
  { district: 'Nalanda', state: 'Bihar', lat: 25.6029, lng: 85.2938, hunger_score: 32.8, level: 'High', population: 2872000 },
  { district: 'Bhojpur', state: 'Bihar', lat: 25.5680, lng: 84.6846, hunger_score: 31.5, level: 'Medium', population: 2728000 },
  { district: 'Rohtas', state: 'Bihar', lat: 25.1218, lng: 84.4677, hunger_score: 29.8, level: 'Medium', population: 2965000 },

  // ===== UTTAR PRADESH =====
  { district: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lng: 82.9739, hunger_score: 35.6, level: 'High', population: 3682000 },
  { district: 'Gorakhpur', state: 'Uttar Pradesh', lat: 26.7584, lng: 83.3692, hunger_score: 34.2, level: 'High', population: 4448000 },
  { district: 'Allahabad', state: 'Uttar Pradesh', lat: 25.4448, lng: 81.8432, hunger_score: 32.8, level: 'High', population: 3706000 },
  { district: 'Sant Kabir Nagar', state: 'Uttar Pradesh', lat: 26.7808, lng: 82.7285, hunger_score: 34.2, level: 'High', population: 1715000 },
  { district: 'Azamgarh', state: 'Uttar Pradesh', lat: 26.0692, lng: 83.1854, hunger_score: 34.5, level: 'High', population: 3935000 },
  { district: 'Sultanpur', state: 'Uttar Pradesh', lat: 26.2679, lng: 82.0751, hunger_score: 32.8, level: 'High', population: 2301000 },
  { district: 'Mahrajganj', state: 'Uttar Pradesh', lat: 27.1465, lng: 83.8905, hunger_score: 31.5, level: 'Medium', population: 2685000 },
  { district: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8388, lng: 78.7738, hunger_score: 31.2, level: 'Medium', population: 4773000 },
  { district: 'Bareilly', state: 'Uttar Pradesh', lat: 28.3670, lng: 79.4244, hunger_score: 29.8, level: 'Medium', population: 4445000 },
  { district: 'Aligarh', state: 'Uttar Pradesh', lat: 27.8815, lng: 78.0746, hunger_score: 26.8, level: 'Medium', population: 3704000 },
  { district: 'Meerut', state: 'Uttar Pradesh', lat: 28.9845, lng: 77.7088, hunger_score: 24.5, level: 'Medium', population: 3453000 },
  { district: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lng: 80.3319, hunger_score: 27.8, level: 'Medium', population: 4581000 },
  { district: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lng: 78.0081, hunger_score: 28.5, level: 'Medium', population: 4416000 },
  { district: 'Faizabad', state: 'Uttar Pradesh', lat: 26.8461, lng: 81.9972, hunger_score: 27.8, level: 'Medium', population: 2470000 },
  { district: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462, hunger_score: 21.5, level: 'Medium', population: 4609000 },

  // ===== MADHYA PRADESH =====
  { district: 'Satna', state: 'Madhya Pradesh', lat: 24.5756, lng: 80.8237, hunger_score: 29.5, level: 'Medium', population: 2229000 },
  { district: 'Rewa', state: 'Madhya Pradesh', lat: 24.5097, lng: 81.2995, hunger_score: 31.2, level: 'Medium', population: 2355000 },
  { district: 'Sagar', state: 'Madhya Pradesh', lat: 23.8388, lng: 78.7378, hunger_score: 28.5, level: 'Medium', population: 2378000 },
  { district: 'Dewas', state: 'Madhya Pradesh', lat: 22.9656, lng: 76.0727, hunger_score: 26.8, level: 'Medium', population: 1563000 },
  { district: 'Chhindwara', state: 'Madhya Pradesh', lat: 22.0573, lng: 78.9397, hunger_score: 27.8, level: 'Medium', population: 2091000 },
  { district: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2124, lng: 78.1772, hunger_score: 27.8, level: 'Medium', population: 2037000 },
  { district: 'Jabalpur', state: 'Madhya Pradesh', lat: 23.1815, lng: 79.9864, hunger_score: 25.6, level: 'Medium', population: 2463000 },
  { district: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lng: 77.4126, hunger_score: 24.5, level: 'Medium', population: 2378000 },
  { district: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lng: 75.8577, hunger_score: 19.8, level: 'Low', population: 4012000 },
  { district: 'Ujjain', state: 'Madhya Pradesh', lat: 23.1825, lng: 75.7764, hunger_score: 24.5, level: 'Medium', population: 1986000 },

  // ===== JHARKHAND =====
  { district: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lng: 85.3095, hunger_score: 24.5, level: 'Medium', population: 2915000 },
  { district: 'Giridih', state: 'Jharkhand', lat: 24.1901, lng: 86.3014, hunger_score: 24.5, level: 'Medium', population: 1945000 },
  { district: 'Deoghar', state: 'Jharkhand', lat: 24.4856, lng: 86.6952, hunger_score: 23.8, level: 'Medium', population: 1312000 },
  { district: 'Hazaribagh', state: 'Jharkhand', lat: 23.9925, lng: 85.3638, hunger_score: 22.8, level: 'Medium', population: 1734000 },
  { district: 'Dhanbad', state: 'Jharkhand', lat: 23.7957, lng: 86.4304, hunger_score: 21.5, level: 'Medium', population: 2682000 },
  { district: 'Bokaro', state: 'Jharkhand', lat: 23.6690, lng: 86.1512, hunger_score: 19.8, level: 'Low', population: 2068000 },
  { district: 'Jamshedpur', state: 'Jharkhand', lat: 22.8046, lng: 86.2024, hunger_score: 18.5, level: 'Low', population: 1300000 },

  // ===== WEST BENGAL =====
  { district: 'Birbhum', state: 'West Bengal', lat: 23.9102, lng: 87.5271, hunger_score: 22.5, level: 'Medium', population: 3502000 },
  { district: 'Malda', state: 'West Bengal', lat: 25.0100, lng: 88.1400, hunger_score: 23.8, level: 'Medium', population: 3997000 },
  { district: 'Murshidabad', state: 'West Bengal', lat: 24.0733, lng: 88.2515, hunger_score: 21.5, level: 'Medium', population: 7102000 },
  { district: 'Darjeeling', state: 'West Bengal', lat: 27.0360, lng: 88.2626, hunger_score: 14.5, level: 'Low', population: 1605000 },
  { district: 'Bardhaman', state: 'West Bengal', lat: 23.2324, lng: 87.8618, hunger_score: 18.5, level: 'Low', population: 5440000 },
  { district: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639, hunger_score: 9.2, level: 'Low', population: 4497000 },
  { district: 'Howrah', state: 'West Bengal', lat: 22.5958, lng: 88.2896, hunger_score: 13.8, level: 'Low', population: 4850000 },
  { district: 'North 24 Parganas', state: 'West Bengal', lat: 22.6809, lng: 88.5025, hunger_score: 12.5, level: 'Low', population: 10120000 },

  // ===== ODISHA =====
  { district: 'Koraput', state: 'Odisha', lat: 18.8146, lng: 82.7113, hunger_score: 24.5, level: 'Medium', population: 1382000 },
  { district: 'Balasore', state: 'Odisha', lat: 21.4928, lng: 86.9316, hunger_score: 21.5, level: 'Medium', population: 2320000 },
  { district: 'Sambalpur', state: 'Odisha', lat: 21.4476, lng: 83.9930, hunger_score: 20.5, level: 'Medium', population: 1071000 },
  { district: 'Cuttack', state: 'Odisha', lat: 20.4625, lng: 85.8828, hunger_score: 18.5, level: 'Low', population: 2624000 },
  { district: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lng: 85.8245, hunger_score: 16.8, level: 'Low', population: 837000 },

  // ===== RAJASTHAN =====
  { district: 'Bharatpur', state: 'Rajasthan', lat: 27.2227, lng: 77.4898, hunger_score: 26.8, level: 'Medium', population: 2556000 },
  { district: 'Alwar', state: 'Rajasthan', lat: 27.8430, lng: 76.6255, hunger_score: 24.5, level: 'Medium', population: 3675000 },
  { district: 'Bikaner', state: 'Rajasthan', lat: 28.0229, lng: 73.3119, hunger_score: 22.8, level: 'Medium', population: 2387000 },
  { district: 'Ajmer', state: 'Rajasthan', lat: 26.4499, lng: 74.6399, hunger_score: 21.5, level: 'Medium', population: 2584000 },
  { district: 'Sikar', state: 'Rajasthan', lat: 27.6117, lng: 75.1399, hunger_score: 22.8, level: 'Medium', population: 2684000 },
  { district: 'Jodhpur', state: 'Rajasthan', lat: 26.2389, lng: 73.0243, hunger_score: 19.5, level: 'Low', population: 3884000 },
  { district: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873, hunger_score: 17.8, level: 'Low', population: 6607000 },
  { district: 'Kota', state: 'Rajasthan', lat: 25.1828, lng: 75.8396, hunger_score: 18.5, level: 'Low', population: 2180000 },
  { district: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lng: 73.7125, hunger_score: 21.2, level: 'Medium', population: 3068000 },

  // ===== MAHARASHTRA =====
  { district: 'Solapur', state: 'Maharashtra', lat: 17.6800, lng: 75.9200, hunger_score: 21.5, level: 'Medium', population: 4322000 },
  { district: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lng: 79.0882, hunger_score: 19.8, level: 'Low', population: 2405000 },
  { district: 'Amravati', state: 'Maharashtra', lat: 20.9254, lng: 77.7799, hunger_score: 21.2, level: 'Medium', population: 2946000 },
  { district: 'Aurangabad', state: 'Maharashtra', lat: 19.8762, lng: 75.3433, hunger_score: 18.8, level: 'Low', population: 3691000 },
  { district: 'Nashik', state: 'Maharashtra', lat: 20.0059, lng: 73.7908, hunger_score: 17.5, level: 'Low', population: 3611000 },
  { district: 'Kolhapur', state: 'Maharashtra', lat: 16.7050, lng: 74.2434, hunger_score: 16.8, level: 'Low', population: 3876000 },
  { district: 'Thane', state: 'Maharashtra', lat: 19.1861, lng: 72.9752, hunger_score: 9.2, level: 'Low', population: 3702000 },
  { district: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lng: 72.8777, hunger_score: 11.8, level: 'Low', population: 12440000 },
  { district: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, hunger_score: 9.5, level: 'Low', population: 6276000 },
  { district: 'Navi Mumbai', state: 'Maharashtra', lat: 19.0330, lng: 73.0297, hunger_score: 8.5, level: 'Low', population: 1806000 },

  // ===== GUJARAT =====
  { district: 'Junagadh', state: 'Gujarat', lat: 21.5222, lng: 70.4579, hunger_score: 11.2, level: 'Low', population: 274000 },
  { district: 'Bhavnagar', state: 'Gujarat', lat: 21.7645, lng: 72.1519, hunger_score: 9.8, level: 'Low', population: 606000 },
  { district: 'Anand', state: 'Gujarat', lat: 22.5647, lng: 72.9289, hunger_score: 9.2, level: 'Low', population: 2094000 },
  { district: 'Bharuch', state: 'Gujarat', lat: 21.6910, lng: 73.0148, hunger_score: 9.5, level: 'Low', population: 1511000 },
  { district: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714, hunger_score: 10.5, level: 'Low', population: 6352000 },
  { district: 'Surat', state: 'Gujarat', lat: 21.1702, lng: 72.8311, hunger_score: 7.8, level: 'Low', population: 6057000 },
  { district: 'Vadodara', state: 'Gujarat', lat: 22.3072, lng: 73.1812, hunger_score: 9.2, level: 'Low', population: 1666000 },
  { district: 'Rajkot', state: 'Gujarat', lat: 22.3039, lng: 70.8022, hunger_score: 8.5, level: 'Low', population: 1335000 },
  { district: 'Gandhinagar', state: 'Gujarat', lat: 23.2156, lng: 72.6369, hunger_score: 6.8, level: 'Low', population: 2082000 },

  // ===== TAMIL NADU =====
  { district: 'Dindigul', state: 'Tamil Nadu', lat: 10.3690, lng: 77.9800, hunger_score: 11.8, level: 'Low', population: 2159000 },
  { district: 'Vellore', state: 'Tamil Nadu', lat: 12.9165, lng: 79.1325, hunger_score: 10.8, level: 'Low', population: 1791000 },
  { district: 'Salem', state: 'Tamil Nadu', lat: 11.6643, lng: 78.1460, hunger_score: 11.2, level: 'Low', population: 3482000 },
  { district: 'Thanjavur', state: 'Tamil Nadu', lat: 10.7852, lng: 79.1391, hunger_score: 10.2, level: 'Low', population: 2405000 },
  { district: 'Tiruchirappalli', state: 'Tamil Nadu', lat: 10.7905, lng: 78.7045, hunger_score: 8.8, level: 'Low', population: 2722000 },
  { district: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lng: 78.1198, hunger_score: 9.5, level: 'Low', population: 3018000 },
  { district: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lng: 76.9558, hunger_score: 7.2, level: 'Low', population: 3458000 },
  { district: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707, hunger_score: 5.8, level: 'Low', population: 4681000 },

  // ===== KARNATAKA =====
  { district: 'Gulbarga', state: 'Karnataka', lat: 17.3293, lng: 76.8374, hunger_score: 16.5, level: 'Low', population: 2565000 },
  { district: 'Bellary', state: 'Karnataka', lat: 15.1422, lng: 76.9217, hunger_score: 15.5, level: 'Low', population: 2452000 },
  { district: 'Belgaum', state: 'Karnataka', lat: 15.8497, lng: 74.5027, hunger_score: 13.8, level: 'Low', population: 2178000 },
  { district: 'Hubli', state: 'Karnataka', lat: 15.3647, lng: 75.1249, hunger_score: 12.5, level: 'Low', population: 943000 },
  { district: 'Dharwad', state: 'Karnataka', lat: 15.4589, lng: 75.0078, hunger_score: 11.5, level: 'Low', population: 1847000 },
  { district: 'Tumkur', state: 'Karnataka', lat: 13.3379, lng: 77.1170, hunger_score: 12.8, level: 'Low', population: 2678000 },
  { district: 'Mangalore', state: 'Karnataka', lat: 12.9141, lng: 74.8560, hunger_score: 6.8, level: 'Low', population: 4995000 },
  { district: 'Mysore', state: 'Karnataka', lat: 12.2958, lng: 76.6394, hunger_score: 7.8, level: 'Low', population: 9902000 },
  { district: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946, hunger_score: 5.2, level: 'Low', population: 8444000 },

  // ===== KERALA =====
  { district: 'Palakkad', state: 'Kerala', lat: 10.7867, lng: 76.6548, hunger_score: 5.2, level: 'Low', population: 2810000 },
  { district: 'Malappuram', state: 'Kerala', lat: 11.0510, lng: 76.0727, hunger_score: 4.8, level: 'Low', population: 4112000 },
  { district: 'Kollam', state: 'Kerala', lat: 8.8932, lng: 76.6141, hunger_score: 4.5, level: 'Low', population: 2635000 },
  { district: 'Kannur', state: 'Kerala', lat: 11.8745, lng: 75.3704, hunger_score: 4.2, level: 'Low', population: 2523000 },
  { district: 'Thrissur', state: 'Kerala', lat: 10.5276, lng: 76.2144, hunger_score: 3.8, level: 'Low', population: 3121000 },
  { district: 'Kozhikode', state: 'Kerala', lat: 11.2588, lng: 75.7824, hunger_score: 4.2, level: 'Low', population: 3086000 },
  { district: 'Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673, hunger_score: 3.5, level: 'Low', population: 2117000 },
  { district: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lng: 76.9366, hunger_score: 2.8, level: 'Low', population: 3306000 },

  // ===== DELHI & HARYANA =====
  { district: 'East Delhi', state: 'Delhi', lat: 28.6500, lng: 77.3000, hunger_score: 8.8, level: 'Low', population: 2300000 },
  { district: 'West Delhi', state: 'Delhi', lat: 28.6500, lng: 77.2500, hunger_score: 8.2, level: 'Low', population: 2100000 },
  { district: 'New Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090, hunger_score: 7.5, level: 'Low', population: 1405000 },
  { district: 'Hisar', state: 'Haryana', lat: 29.1647, lng: 75.7350, hunger_score: 11.8, level: 'Low', population: 1746000 },
  { district: 'Rohtak', state: 'Haryana', lat: 28.8955, lng: 76.5895, hunger_score: 10.8, level: 'Low', population: 1136000 },
  { district: 'Panipat', state: 'Haryana', lat: 29.3909, lng: 76.9685, hunger_score: 11.2, level: 'Low', population: 1309000 },
  { district: 'Karnal', state: 'Haryana', lat: 29.6857, lng: 76.9905, hunger_score: 9.5, level: 'Low', population: 1385000 },
  { district: 'Faridabad', state: 'Haryana', lat: 28.4089, lng: 77.3178, hunger_score: 8.5, level: 'Low', population: 1798000 },
  { district: 'Gurgaon', state: 'Haryana', lat: 28.4595, lng: 77.0266, hunger_score: 6.8, level: 'Low', population: 2382000 },

  // ===== PUNJAB =====
  { district: 'Hoshiarpur', state: 'Punjab', lat: 31.5092, lng: 75.9102, hunger_score: 7.8, level: 'Low', population: 1586000 },
  { district: 'Bathinda', state: 'Punjab', lat: 30.2110, lng: 74.9460, hunger_score: 8.5, level: 'Low', population: 1388000 },
  { district: 'Patiala', state: 'Punjab', lat: 30.3363, lng: 76.4000, hunger_score: 7.5, level: 'Low', population: 1996000 },
  { district: 'Jalandhar', state: 'Punjab', lat: 31.3260, lng: 75.5762, hunger_score: 6.8, level: 'Low', population: 2182000 },
  { district: 'Amritsar', state: 'Punjab', lat: 31.6340, lng: 74.8723, hunger_score: 7.8, level: 'Low', population: 1176000 },
  { district: 'Ludhiana', state: 'Punjab', lat: 30.9010, lng: 75.8573, hunger_score: 7.2, level: 'Low', population: 3496000 },
  { district: 'Chandigarh', state: 'Chandigarh', lat: 30.7333, lng: 76.7794, hunger_score: 5.2, level: 'Low', population: 1026000 },

  // ===== ANDHRA & TELANGANA =====
  { district: 'Kurnool', state: 'Andhra Pradesh', lat: 15.8281, lng: 78.0373, hunger_score: 15.5, level: 'Low', population: 2802000 },
  { district: 'Nellore', state: 'Andhra Pradesh', lat: 14.4426, lng: 79.9865, hunger_score: 14.5, level: 'Low', population: 2964000 },
  { district: 'Kadapa', state: 'Andhra Pradesh', lat: 14.4790, lng: 78.8320, hunger_score: 14.5, level: 'Low', population: 2896000 },
  { district: 'Guntur', state: 'Andhra Pradesh', lat: 16.3067, lng: 80.4365, hunger_score: 13.8, level: 'Low', population: 3147000 },
  { district: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lng: 80.6480, hunger_score: 12.5, level: 'Low', population: 2957000 },
  { district: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lng: 83.2185, hunger_score: 11.2, level: 'Low', population: 4281000 },
  { district: 'Tirupati', state: 'Andhra Pradesh', lat: 13.6288, lng: 79.4192, hunger_score: 11.8, level: 'Low', population: 2874000 },
  { district: 'Karimnagar', state: 'Telangana', lat: 18.4386, lng: 79.1288, hunger_score: 12.8, level: 'Low', population: 1016000 },
  { district: 'Nizamabad', state: 'Telangana', lat: 18.6725, lng: 78.0941, hunger_score: 13.8, level: 'Low', population: 2354000 },
  { district: 'Warangal', state: 'Telangana', lat: 17.9784, lng: 79.5941, hunger_score: 14.5, level: 'Low', population: 1136000 },
  { district: 'Hyderabad', state: 'Telangana', lat: 17.3850, lng: 78.4867, hunger_score: 5.8, level: 'Low', population: 9746000 },

  // ===== CHHATTISGARH =====
  { district: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lng: 81.6296, hunger_score: 22.8, level: 'Medium', population: 2082000 },
  { district: 'Bilaspur', state: 'Chhattisgarh', lat: 22.0418, lng: 82.1553, hunger_score: 21.5, level: 'Medium', population: 2026000 },
  { district: 'Rajnandgaon', state: 'Chhattisgarh', lat: 21.0336, lng: 81.0320, hunger_score: 22.5, level: 'Medium', population: 1543000 },
  { district: 'Korba', state: 'Chhattisgarh', lat: 22.3569, lng: 82.7520, hunger_score: 21.8, level: 'Medium', population: 1207000 },
  { district: 'Durg', state: 'Chhattisgarh', lat: 21.1924, lng: 81.2849, hunger_score: 20.5, level: 'Medium', population: 1727000 },
  { district: 'Bhilai', state: 'Chhattisgarh', lat: 21.2094, lng: 81.4295, hunger_score: 19.5, level: 'Low', population: 1154000 },

  // ===== NORTHEAST =====
  { district: 'Guwahati', state: 'Assam', lat: 26.1445, lng: 91.7362, hunger_score: 15.8, level: 'Low', population: 962000 },
  { district: 'Silchar', state: 'Assam', lat: 24.8333, lng: 92.7833, hunger_score: 17.5, level: 'Low', population: 229000 },
  { district: 'Dibrugarh', state: 'Assam', lat: 27.4789, lng: 94.9102, hunger_score: 14.5, level: 'Low', population: 154000 },
  { district: 'Imphal', state: 'Manipur', lat: 24.8170, lng: 93.9368, hunger_score: 11.5, level: 'Low', population: 250000 },
  { district: 'Kohima', state: 'Nagaland', lat: 25.6751, lng: 94.1106, hunger_score: 13.5, level: 'Low', population: 267000 },
  { district: 'Aizawl', state: 'Mizoram', lat: 23.7300, lng: 92.7200, hunger_score: 9.5, level: 'Low', population: 400000 },
  { district: 'Agartala', state: 'Tripura', lat: 23.8315, lng: 91.2868, hunger_score: 14.5, level: 'Low', population: 522000 },
  { district: 'Gangtok', state: 'Sikkim', lat: 27.3314, lng: 88.6138, hunger_score: 6.5, level: 'Low', population: 323000 },
  { district: 'Shillong', state: 'Meghalaya', lat: 25.5787, lng: 91.8933, hunger_score: 15.5, level: 'Low', population: 354000 },

  // ===== UTTARAKHAND & HIMACHAL =====
  { district: 'Almora', state: 'Uttarakhand', lat: 29.5600, lng: 79.6650, hunger_score: 16.5, level: 'Low', population: 622000 },
  { district: 'Haridwar', state: 'Uttarakhand', lat: 29.9457, lng: 78.1342, hunger_score: 14.5, level: 'Low', population: 3100000 },
  { district: 'Nainital', state: 'Uttarakhand', lat: 29.3803, lng: 79.4636, hunger_score: 13.8, level: 'Low', population: 950000 },
  { district: 'Dehradun', state: 'Uttarakhand', lat: 30.3165, lng: 78.0322, hunger_score: 12.5, level: 'Low', population: 1698000 },
  { district: 'Rishikesh', state: 'Uttarakhand', lat: 30.1082, lng: 78.2949, hunger_score: 12.8, level: 'Low', population: 102000 },
  { district: 'Kangra', state: 'Himachal Pradesh', lat: 32.1013, lng: 76.2699, hunger_score: 8.8, level: 'Low', population: 1510000 },
  { district: 'Mandi', state: 'Himachal Pradesh', lat: 31.7083, lng: 76.9314, hunger_score: 9.5, level: 'Low', population: 999000 },
  { district: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lng: 77.1734, hunger_score: 7.8, level: 'Low', population: 200000 },

  // ===== UNION TERRITORIES =====
  { district: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lng: 74.7973, hunger_score: 14.5, level: 'Low', population: 1266000 },
  { district: 'Jammu', state: 'Jammu & Kashmir', lat: 32.7266, lng: 74.8570, hunger_score: 12.8, level: 'Low', population: 576000 },
  { district: 'Puducherry', state: 'Puducherry', lat: 11.9416, lng: 79.8083, hunger_score: 5.8, level: 'Low', population: 1244000 },
];

// ===== FOOD LISTINGS =====
const DATA = {
  foods: [
    { id: 1, emoji: '🥘', name: 'Paneer Butter Masala + Rice', qty: '8 kg', srv: '40 servings', type: 'Veg', posted: '20 min ago', exp: '3 hrs', addr: 'Hotel Raj Palace, Anna Salai, Chennai', status: 'urgent', ngo: null },
    { id: 2, emoji: '🍰', name: 'Birthday Cake & Sweets', qty: '3 kg', srv: '15 servings', type: 'Veg', posted: '1 hr ago', exp: '12 hrs', addr: 'Events Palace, T. Nagar, Chennai', status: 'available', ngo: null },
    { id: 3, emoji: '🍛', name: 'Vegetable Biryani', qty: '15 kg', srv: '75 servings', type: 'Veg', posted: '2 hrs ago', exp: '5 hrs', addr: 'Spice Garden, Egmore, Chennai', status: 'claimed', ngo: 'Helping Hands Foundation' },
    { id: 4, emoji: '🥗', name: 'Mixed Salads & Fruits', qty: '5 kg', srv: '25 servings', type: 'Veg', posted: '3 hrs ago', exp: '8 hrs', addr: 'Green Bowl Café, Adyar, Chennai', status: 'available', ngo: null },
    { id: 5, emoji: '🍗', name: 'Grilled Chicken & Naan', qty: '12 kg', srv: '60 servings', type: 'Non-Veg', posted: '45 min ago', exp: '4 hrs', addr: 'Barbeque Nation, OMR, Chennai', status: 'urgent', ngo: null },
    { id: 6, emoji: '🥞', name: 'Breakfast Items (Idli/Dosa)', qty: '20 kg', srv: '100 servings', type: 'Veg', posted: '6 hrs ago', exp: '2 hrs', addr: 'Saravana Bhavan, Anna Nagar', status: 'claimed', ngo: 'Food for All Trust' },
  ],

  activity: [
    { emoji: '🍛', name: 'Dal Rice — Spice Garden', meta: ['8 kg', 'Helping Hands', '2h ago'], status: 'claimed', statusLabel: 'Delivered' },
    { emoji: '🍞', name: 'Bread Loaves — City Bakery', meta: ['24 pcs', 'Food for All', '5h ago'], status: 'claimed', statusLabel: 'Delivered' },
    { emoji: '🥘', name: 'Paneer Gravy — Hotel Park', meta: ['5 kg', 'Pending...', '20m ago'], status: 'urgent', statusLabel: 'Urgent' },
    { emoji: '🍰', name: 'Cake & Sweets — Events Co.', meta: ['3 kg', 'Child Care Trust', '1h ago'], status: 'available', statusLabel: 'Available' },
  ],

  ngos: [
    { emoji: '🏠', name: 'Helping Hands Foundation', desc: 'Serves 200+ meals/day • Est. 2015 • Covers North Chennai, Royapuram, Central areas', cap: 72, capClass: 'c-green', tags: ['Veg', 'Non-Veg', 'Daily ops'], rating: 4.8, distance: '2.4 km', status: 'online' },
    { emoji: '🌟', name: 'Food for All Trust', desc: 'Serves 150+ meals/day • Est. 2018 • Adyar, T. Nagar, Mylapore focus', cap: 45, capClass: 'c-amber', tags: ['Veg only', 'Daily ops'], rating: 4.6, distance: '4.1 km', status: 'online' },
    { emoji: '🧒', name: 'Child Care Society', desc: 'Serves 80+ meals/day • Focus on children under 12 • Est. 2012', cap: 91, capClass: 'c-red', tags: ['Veg', 'Sweets', 'Children'], rating: 4.9, distance: '6.2 km', status: 'busy' },
    { emoji: '👴', name: 'Elder Welfare Initiative', desc: 'Serves 50+ elderly daily • Night shelter ops • Est. 2019', cap: 30, capClass: 'c-green', tags: ['Soft food', 'Elder care'], rating: 4.5, distance: '8.7 km', status: 'offline' },
    { emoji: '🌿', name: 'Green Plate Society', desc: 'Vegan/organic surplus redistribution • Est. 2021 • South Chennai', cap: 55, capClass: 'c-amber', tags: ['Vegan', 'Organic'], rating: 4.3, distance: '5.6 km', status: 'online' },
    { emoji: '🏥', name: 'Hope & Heal Foundation', desc: 'Serves patients & caregivers at hospitals • Est. 2020', cap: 40, capClass: 'c-green', tags: ['Soft food', 'Low-spice', 'Hospital'], rating: 4.7, distance: '3.9 km', status: 'online' },
  ],

  ngoMini: [
    { emoji: '🏠', name: 'Helping Hands Foundation', detail: '200+/day • 2.4 km', status: 'online' },
    { emoji: '🌟', name: 'Food for All Trust',       detail: '150+/day • 4.1 km', status: 'online' },
    { emoji: '🧒', name: 'Child Care Society',       detail: '80+/day  • 6.2 km', status: 'busy' },
    { emoji: '👴', name: 'Elder Welfare Initiative', detail: '50+/day  • 8.7 km', status: 'offline' },
  ],

  volunteers: [
    { emoji: '🧑', name: 'Arjun Mehta',    meta: 'Bike 🏍️ • 1.2 km', status: 'online',  score: 142 },
    { emoji: '👩', name: 'Priya Sharma',   meta: 'Car 🚗 • 2.8 km',  status: 'online',  score: 98  },
    { emoji: '👨', name: 'Ravi Kumar',     meta: 'Bike 🏍️ • 3.5 km', status: 'busy',    score: 215 },
    { emoji: '👩', name: 'Sneha Iyer',     meta: 'Walk 🚶 • 0.8 km', status: 'online',  score: 67  },
    { emoji: '🧑', name: 'Karthik Raja',   meta: 'Car 🚗 • 5.1 km',  status: 'offline', score: 189 },
    { emoji: '👨', name: 'Dinesh Babu',    meta: 'Bike 🏍️ • 2.2 km', status: 'online',  score: 73  },
  ],

  lbRestaurants: [
    { emoji: '🌶️', name: 'Spice Garden',     sub: '2,140 meals rescued', score: 950,  rankClass: 'g', pct: 95 },
    { emoji: '🍽️', name: 'Hotel Raj Palace', sub: '1,820 meals rescued', score: 810,  rankClass: 's', pct: 80 },
    { emoji: '🥐', name: 'City Bakery',       sub: '1,245 meals rescued', score: 620,  rankClass: 'b', pct: 65 },
    { emoji: '🌿', name: 'You (Raj Kumar)',    sub: '847 meals rescued',   score: 420,  rankClass: '',  pct: 44 },
    { emoji: '🍜', name: 'Noodle House',       sub: '680 meals rescued',   score: 340,  rankClass: '',  pct: 35 },
  ],

  lbNGOs: [
    { emoji: '🧒', name: 'Child Care Society',       sub: '8,400 meals • 100% on-time', score: '⭐ 4.9', rankClass: 'g', pct: 98 },
    { emoji: '🏠', name: 'Helping Hands Foundation', sub: '14,200 meals • 97% on-time', score: '⭐ 4.8', rankClass: 's', pct: 88 },
    { emoji: '🌟', name: 'Food for All Trust',        sub: '9,800 meals • 95% on-time',  score: '⭐ 4.6', rankClass: 'b', pct: 75 },
    { emoji: '🏥', name: 'Hope & Heal Foundation',    sub: '4,100 meals • 93% on-time', score: '⭐ 4.5', rankClass: '',  pct: 60 },
  ],

  alerts: [
    { dot: 'r', text: '🚨 <strong>URGENT:</strong> Paneer Gravy at Hotel Raj Palace expires in 3 hours — no NGO assigned yet!', time: 'Just now • AI generated' },
    { dot: 'a', text: '📊 <strong>AI Prediction:</strong> High food demand near Central Railway Station tonight (8–11 PM) due to weekend crowd.', time: '15 min ago • AI generated' },
    { dot: 'a', text: '⚠️ Child Care Society is at <strong>91% capacity</strong> — divert food to Food for All Trust instead.', time: '32 min ago • AI generated' },
    { dot: 'g', text: '✅ Vegetable Biryani from Spice Garden (15 kg) delivered to Helping Hands. <strong>75 people fed!</strong>', time: '2 hours ago' },
    { dot: 'g', text: '🆕 <strong>New NGO</strong> "Elder Welfare Initiative" joined & verified. Serves 50+ elderly daily.', time: '5 hours ago' },
    { dot: 'g', text: '🏆 You are now <strong>Rank #4</strong> on the Impact Leaderboard. 78 more meals to reach Rank #3!', time: '1 day ago' },
  ],

  weekly: [
    { lbl: 'Mon', val: 86,  h: 60 },
    { lbl: 'Tue', val: 124, h: 85 },
    { lbl: 'Wed', val: 98,  h: 68 },
    { lbl: 'Thu', val: 145, h: 100 },
    { lbl: 'Fri', val: 112, h: 77 },
    { lbl: 'Sat', val: 138, h: 95 },
    { lbl: 'Sun', val: 0,   h: 5 },
  ],

  monthly: [
    { lbl: 'Jan', val: 420,  h: 30 },
    { lbl: 'Feb', val: 580,  h: 42 },
    { lbl: 'Mar', val: 740,  h: 53 },
    { lbl: 'Apr', val: 960,  h: 68 },
    { lbl: 'May', val: 1100, h: 79 },
    { lbl: 'Jun', val: 1400, h: 100 },
    { lbl: 'Jul', val: 1200, h: 86 },
    { lbl: 'Aug', val: 0,    h: 4 },
  ],

  zones: [
    { name: 'Royapuram',       lat: 13.1112, lng: 80.2923, pct: '32%', pop: '~3,800 people', ngos: '1 NGO nearby', level: 'high' },
    { name: 'North Chennai',   lat: 13.1500, lng: 80.2800, pct: '28%', pop: '~4,200 people', ngos: '2 NGOs nearby', level: 'high' },
    { name: 'Perambur',        lat: 13.1100, lng: 80.2300, pct: '25%', pop: '~2,900 people', ngos: '3 NGOs nearby', level: 'high' },
    { name: 'Central Chennai', lat: 13.0827, lng: 80.2707, pct: '18%', pop: '~2,100 people', ngos: '4 NGOs nearby', level: 'medium' },
    { name: 'Washermanpet',    lat: 13.1200, lng: 80.2850, pct: '15%', pop: '~1,800 people', ngos: '2 NGOs nearby', level: 'medium' },
    { name: 'Vepery',          lat: 13.0980, lng: 80.2650, pct: '12%', pop: '~1,200 people', ngos: '3 NGOs nearby', level: 'medium' },
    { name: 'T. Nagar',        lat: 13.0418, lng: 80.2341, pct:  '6%', pop:   '~800 people', ngos: '5 NGOs nearby', level: 'low' },
    { name: 'Mylapore',        lat: 13.0368, lng: 80.2676, pct:  '4%', pop:   '~500 people', ngos: '4 NGOs nearby', level: 'low' },
  ],

  ngoLocations: [
    { name: 'Helping Hands Foundation', lat: 13.0894, lng: 80.2785, cap: '200 meals', trust: '4.8★' },
    { name: 'Food for All Trust',        lat: 13.0480, lng: 80.2380, cap: '150 meals', trust: '4.6★' },
    { name: 'Child Care Society',        lat: 13.1050, lng: 80.2600, cap: '80 meals',  trust: '4.9★' },
    { name: 'Elder Welfare Initiative',  lat: 13.0730, lng: 80.2960, cap: '50 meals',  trust: '4.5★' },
  ],

  restaurantLocations: [
    { name: 'Hotel Raj Palace (You)',   lat: 13.0650, lng: 80.2550 },
    { name: 'Spice Garden',             lat: 13.0780, lng: 80.2720 },
    { name: 'City Bakery',              lat: 13.0420, lng: 80.2200 },
  ],

  aiResponses: {
    predict: `🔮 <strong>AI Waste Forecast for Tonight:</strong><br>Based on 30 days of your sales history + today being a Friday + overcast weather (estimated 15% lower footfall), I predict:<br>• 🍛 Biryani & Rice: ~6 kg<br>• 🥘 Dal & Sabzi: ~4.5 kg<br>• 🫓 Rotis: ~3.7 kg<br><strong>Total: ~14.2 kg surplus (~71 servings)</strong><br>💡 Recommendation: Alert Helping Hands Foundation by 7:30 PM. They can handle 14 kg easily.`,

    ngo: `🤝 <strong>AI NGO Match Results:</strong><br>For <em>Paneer Gravy (8 kg, Urgent)</em>:<br>✅ <strong>#1 — Helping Hands Foundation</strong><br>Distance: 2.4 km • Capacity: 72% • Handles veg/non-veg • Avg pickup: 18 min<br>• #2 — Food for All Trust — 4.1 km, 45% capacity<br>• ❌ Child Care Society — 91% capacity, not recommended<br>Shall I send a pickup request to Helping Hands now?`,

    hunger: `🗺️ <strong>ML-Powered Hunger Zone Report:</strong><br>Based on NITI Aayog MPI 2023 & NFHS-5 data, the hungriest regions are:<br>🔴 <strong>Critical (40-52%):</strong><br>• Bihar: Araria (51.7%), Sitamarhi (47.8%), Madhubani (45.6%)<br>🟠 <strong>High (30-40%):</strong><br>• UP: Varanasi (35.6%), Gorakhpur (34.2%)<br>• Jharkhand: Ranchi (24.5%)<br>🟢 <strong>Low (0-20%):</strong><br>• Kerala: All districts < 6%<br>• Tamil Nadu: Chennai (5.8%)<br>• Karnataka: Bangalore (5.2%)<br>💡 <strong>Food surplus from Chennai should go to: Bihar, UP, Jharkhand regions with highest hunger scores!</strong>`,

    route: `🚴 <strong>Optimized Delivery Route (3 stops):</strong><br>Start → Hotel Raj Palace (2.1 km)<br>→ City Bakery (+1.4 km) → Pickup bread<br>→ Green Bowl Café (+0.9 km) → Pickup salads<br>→ Helping Hands NGO (+3.2 km) → Drop all<br><strong>Total: 7.6 km • ~42 min • 31% fuel saved</strong><br>✅ This route covers all urgent pickups before 9 PM.`,

    impact: `🌍 <strong>Your Impact This Month:</strong><br>• 🍱 847 meals rescued (Rank #4 platform-wide)<br>• 🌿 ~213 kg CO₂ emissions prevented<br>• 💰 ₹42,000 in food value saved from waste<br>• 👥 ~3,400 people fed<br>• ⭐ Your Impact Score: <strong>420 pts</strong><br>Keep going! 78 more meals to reach Rank #3 🏆`,

    default: `Great question! I'm analyzing your data... 🤔<br>Here's what I can help you with:<br>• 🔮 Predict tonight's food surplus<br>• 🤝 Auto-match NGOs for urgent pickups<br>• 🗺️ Show hunger zones across India (ML-powered)<br>• 🚴 Optimize volunteer delivery routes<br>• 📊 Generate impact reports<br>Try one of the quick prompts below, or describe your situation!`,
  },
};

// Export DATA globally (for in-browser scripts)
if (typeof window !== 'undefined') {
  window.DATA = DATA;
}

console.log('DATA object defined with', Object.keys(DATA).length, 'properties');

// Export for use in map.js (Node/SSR)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { DATA, ML_PREDICTIONS };
}

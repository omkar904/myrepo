// ===================================
// PRODUCTS DATABASE
// ===================================

// Initialize products
function initializeProducts() {
    const storedProducts = localStorage.getItem('products');
    const storedCount = storedProducts ? JSON.parse(storedProducts).length : 0;

    // Initialize if empty or if we have fewer products than expected (indicating old data)
    if (!storedProducts || storedCount < 50) {
        const defaultProducts = [
            {
                id: '1',
                name: 'Royal Velvet Sofa',
                category: 'Sofas',
                price: 65000,
                description: 'Luxurious 3-seater velvet sofa with gold accents and premium cushioning. Perfect for your living room.',
                image: 'https://images.unsplash.com/photo-1649410775070-d04c76e17512?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8THV4dXJpb3VzJTIwMy1zZWF0ZXIlMjB2ZWx2ZXQlMjBzb2ZhJTIwd2l0aCUyMGdvbGQlMjBhY2NlbnRzJTIwYW5kJTIwcHJlbWl1bSUyMGN1c2hpb25pbmcuJTIwUGVyZmVjdCUyMGZvciUyMHlvdXIlMjBsaXZpbmclMjByb28uLi58ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: true
            },
            {
                id: '2',
                name: 'Classic Leather Armchair',
                category: 'Chairs',
                price: 40000,
                description: 'Handcrafted leather armchair with solid wood frame. Timeless elegance and comfort combined.',
                image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
                inStock: true,
                featured: true
            },
            {
                id: '3',
                name: 'Marble Top Dining Table',
                category: 'Tables',
                price: 95000,
                description: 'Stunning dining table with genuine marble top and brass legs. Seats 8 people comfortably,With Chairs',
                image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800',
                inStock: true,
                featured: true
            },
            {
                id: '4',
                name: 'King Size Luxury Bed',
                category: 'Beds',
                price: 90000,
                description: 'Premium king-size bed with tufted headboard and solid wood frame. Ultimate comfort guaranteed.',
                image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '5',
                name: 'Brass Floor Lamp',
                category: 'Decor',
                price: 5000,
                description: 'Elegant brass floor lamp with adjustable height and designer shade. Perfect ambient lighting.',
                image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '6',
                name: 'Oak Wood Coffee Table',
                category: 'Tables',
                price: 5000,
                description: 'Handcrafted coffee table from solid oak wood with modern design and storage space.',
                image: 'https://images.unsplash.com/photo-1692262089751-7e26b69ad8d1?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8T2FrJTIwV29vZCUyMENvZmZlZSUyMFRhYmxlfGVufDB8fDB8fHww',
                inStock: true,
                featured: true
            },
            {
                id: '7',
                name: 'Velvet Ottoman Set',
                category: 'Chairs',
                price: 28000,
                description: ' Plush velvet ottomans . Versatile seating and footrest option.',
                image: 'https://media.istockphoto.com/id/1498014001/photo/purple-round-stool-chairs-as-furniture-for-the-living-room-interior-furniture.webp?a=1&b=1&s=612x612&w=0&k=20&c=fEjkJRztdkMQ5yW1TJTbEasDNcpGVlS-KijlaWfnPNQ=',
                inStock: true,
                featured: false
            },
            {
                id: '8',
                name: 'Designer Bookshelf',
                category: 'Storage',
                price: 65000,
                description: 'Modern bookshelf with asymmetric design in walnut finish. Perfect for displaying books and decor.',
                image: 'https://images.unsplash.com/photo-1588111948296-83a8e036e004?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TW9kZXJuJTIwYm9va3NoZWxmJTIwd2l0aCUyMGFzeW1tZXRyaWMlMjBkZXNpZ24lMjBpbiUyMHdhbG51dCUyMGZpbmlzaC4lMjBQZXJmZWN0JTIwZm9yJTIwZGlzcGxheWluZyUyMGJvb2tzJTIwYW5kJTIwZGVjb3IuLi4ufGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '9',
                name: 'Chesterfield Sofa',
                category: 'Sofas',
                price: 145000,
                description: 'Classic Chesterfield sofa in premium leather with deep button tufting. Timeless British design.',
                image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
                inStock: true,
                featured: true
            },
            {
                id: '10',
                name: 'Gold Framed Mirror',
                category: 'Decor',
                price: 22000,
                description: 'Large ornate mirror with hand-carved gold frame. Adds grandeur to any room.',
                image: 'https://images.unsplash.com/photo-1729160010511-a996a95c0475?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fExhcmdlJTIwb3JuYXRlJTIwbWlycm9yJTIwd2l0aCUyMGhhbmQtY2FydmVkJTIwZ29sZCUyMGZyYW1lLiUyMEFkZHMlMjBncmFuZGV1ciUyMHRvJTIwYW55JTIwcm9vbS4uLi58ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '11',
                name: 'Luxury Wardrobe',
                category: 'Storage',
                price: 110000,
                description: '3-door wardrobe with mirrored panels and premium wood finish. Ample storage space.',
                image: 'https://plus.unsplash.com/premium_photo-1674773520163-c93eeb8cc2f7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdhcmRyb2JlfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '12',
                name: 'Ergonomic Office Chair',
                category: 'Chairs',
                price: 55000,
                description: 'Premium ergonomic office chair with leather upholstery and adjustable features.',
                image: 'https://plus.unsplash.com/premium_photo-1674049760153-144f4dc9208c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8b2ZmaWNlJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            // New Sofas
            {
                id: '13',
                name: 'Modern Gray Sectional',
                category: 'Sofas',
                price: 85000,
                description: 'Spacious L-shaped sectional sofa in durable gray fabric. Perfect for family gatherings.',
                image: 'https://images.unsplash.com/photo-1759722665614-265fdf133b37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8U3BhY2lvdXMlMjBMLXNoYXBlZCUyMHNlY3Rpb25hbCUyMHNvZmElMjBpbiUyMGR1cmFibGUlMjBncmF5JTIwZmFicmljLiUyMFBlcmZlY3QlMjBmb3IlMjBmYW1pbHklMjBnYXRoZXJpbmdzLi4uLnxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '14',
                name: 'Azure Velvet Loveseat',
                category: 'Sofas',
                price: 65000,
                description: 'Compact and stylish loveseat in striking azure velvet. Adds a pop of color to any room.',
                image: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '15',
                name: 'Minimalist White Sofa',
                category: 'Sofas',
                price: 95000,
                description: 'Clean lines and pristine white fabric define this modern minimalist sofa.',
                image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800',
                inStock: true,
                featured: true
            },
            {
                id: '16',
                name: 'Industrial Leather Couch',
                category: 'Sofas',
                price: 115000,
                description: 'Rugged leather couch with metal frame elements, perfect for industrial loft aesthetics.',
                image: 'https://images.unsplash.com/photo-1762087577636-9d3fb0ab50d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8J1J1Z2dlZCUyMGxlYXRoZXIlMjBjb3VjaCUyMHdpdGglMjBtZXRhbCUyMGZyYW1lJTIwZWxlbWVudHMlMkMlMjBwZXJmZWN0JTIwZm9yJTIwaW5kdXN0cmlhbCUyMGxvZnQlMjBhZXN0aGV0aWNzLiclMkN8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '17',
                name: ' Scandinavian Fabric Sofa',
                category: 'Sofas',
                price: 75000,
                description: 'Light wood legs and soft textured fabric embody the cozy Scandinavian style.',
                image: 'https://images.unsplash.com/photo-1759722665629-29df6ee4f9a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fE1pbmltYWxpc3QlMjBXaGl0ZSUyMFNvZmF8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '18',
                name: 'Reclining Theater Sofa',
                category: 'Sofas',
                price: 135000,
                description: 'Premium reclining sofa with cup holders and storage, ideal for home theaters.',
                image: 'https://media.istockphoto.com/id/917991010/photo/red-color-leather-movie-theater-cinema-seat-chairs.webp?a=1&b=1&s=612x612&w=0&k=20&c=XbbyjvWu6bqB3wo3wEEZLvnywftaRg7lvh1YMRkZ77I=',
                inStock: true,
                featured: false
            },
            {
                id: '19',
                name: 'Emerald Green Sofa',
                category: 'Sofas',
                price: 98000,
                description: 'Deep emerald green velvet sofa that serves as a stunning centerpiece.',
                image: 'https://media.istockphoto.com/id/1176746947/photo/home-interior-mock-up-with-green-sofa-in-living-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=mIiwZv8wS6zjfUAhfTkw1Is0adXFYhDTUcOTIAnlEts=',
                inStock: true,
                featured: true
            },
            {
                id: '20',
                name: 'Modular Beige Sofa',
                category: 'Sofas',
                price: 105000,
                description: 'Versatile modular sofa pieces that can be arranged to fit any space.',
                image: 'https://images.unsplash.com/photo-1512212621149-107ffe572d2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fE1vZHVsYXIlMjBCZWlnZSUyMFNvZmF8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '21',
                name: 'Vintage Lawson Sofa',
                category: 'Sofas',
                price: 82000,
                description: 'Classic Lawson style sofa with rolled arms and comfortable back cushions.',
                image: 'https://plus.unsplash.com/premium_photo-1673125287024-c6edab262607?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VmludGFnZSUyMExhd3NvbiUyMFNvZmF8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '22',
                name: 'Sleeper Sofa Bed',
                category: 'Sofas',
                price: 78000,
                description: 'Practical sofa that easily converts into a comfortable bed for guests.',
                image: 'https://images.unsplash.com/photo-1707968781591-59ff287a54c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTZ8fFNsZWVwZXIlMjBTb2ZhJTIwQmVkfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '23',
                name: 'Tufted High-Back Sofa',
                category: 'Sofas',
                price: 112000,
                description: 'Elegant high-back sofa with button tufting, providing excellent back support.',
                image: 'https://images.unsplash.com/photo-1606977651779-f81379b30e24?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fFR1ZnRlZCUyMEhpZ2gtQmFjayUyMFNvZmF8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '24',
                name: 'Curved Boucle Sofa',
                category: 'Sofas',
                price: 140000,
                description: 'Trendy curved sofa upholstered in soft white boucle fabric.',
                image: 'https://media.istockphoto.com/id/2235418797/photo/abstract-art-and-curved-sofa-in-modern-living-space.webp?a=1&b=1&s=612x612&w=0&k=20&c=CdqXBX_Q3UeK6jQMs2wzsOpj8SBbeTNgqdinnlj0Yrs=',
                inStock: true,
                featured: true
            },
            {
                id: '25',
                name: 'Mid-Century Modern Sofa',
                category: 'Sofas',
                price: 89000,
                description: 'Iconic mid-century design with tapered legs and clean silhouette.',
                image: 'https://images.unsplash.com/photo-1646107543597-e95b90ba4081?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWlkLUNlbnR1cnklMjBNb2Rlcm4lMjBTb2ZhfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '26',
                name: 'Outdoor Rattan Sofa',
                category: 'Sofas',
                price: 55000,
                description: 'Durable rattan sofa with weather-resistant cushions for patio lounging.',
                image: 'https://images.unsplash.com/photo-1670302689961-a5aa5a0d3795?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fE91dGRvb3IlMjBSYXR0YW4lMjBTb2ZhfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '27',
                name: 'Japanese Futon Sofa',
                category: 'Sofas',
                price: 45000,
                description: 'High-profile Japanese style futon sofa, minimalist.',
                image: 'https://images.unsplash.com/photo-1653251307042-c5821df9d527?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fExvdy1wcm9maWxlJTIwSmFwYW5lc2UlMjBzdHlsZSUyMGZ1dG9uJTIwc29mYSUyQyUyMG1pbmltYWxpc3QlMjBhbmQlMjBzcGFjZS1zYXZpbmcuLi4ufGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },

            // New Chairs
            {
                id: '28',
                name: 'Eames Style Lounge Chair',
                category: 'Chairs',
                price: 85000,
                description: 'Iconic lounge chair design with molded plywood and leather.',
                image: 'https://plus.unsplash.com/premium_photo-1759432613840-4e2012d79ee6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SWNvbmljJTIwbG91bmdlJTIwY2hhaXIlMjBkZXNpZ24lMjB3aXRoJTIwbW9sZGVkJTIwcGx5d29vZCUyMGFuZCUyMGxlYXRoZXIuLi4ufGVufDB8fDB8fHww',
                inStock: true,
                featured: true
            },
            {
                id: '29',
                name: 'Wishbone Dining Chair',
                category: 'Chairs',
                price: 18000,
                description: 'Classic wishbone chair with woven paper cord seat and wooden frame.',
                image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '30',
                name: 'Accent Wingback Chair',
                category: 'Chairs',
                price: 32000,
                description: 'Traditional wingback chair with patterned fabric upholstery.',
                image: 'https://plus.unsplash.com/premium_photo-1676893375612-d9ecbbc64071?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFRyYWRpdGlvbmFsJTIwd2luZ2JhY2slMjBjaGFpciUyMHdpdGglMjBwYXR0ZXJuZWQlMjBmYWJyaWMlMjB1cGhvbHN0ZXJ5Li4uLnxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '31',
                name: 'Modern Plastic Shell Chair',
                category: 'Chairs',
                price: 8000,
                description: 'Durable and colorful plastic shell chair with wooden dowel legs.',
                image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '32',
                name: 'Executive Desk Chair',
                category: 'Chairs',
                price: 65000,
                description: 'High-back leather executive chair with lumbar support and swivel.',
                image: 'https://images.unsplash.com/photo-1670946839270-cc4febd43b09?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8SGlnaC1iYWNrJTIwbGVhdGhlciUyMGV4ZWN1dGl2ZSUyMGNoYWlyJTIwd2l0aCUyMGx1bWJhciUyMHN1cHBvcnQlMjBhbmQlMjBzd2l2ZWx8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '33',
                name: 'Rattan Garden Chair',
                category: 'Chairs',
                price: 12000,
                description: 'Natural rattan chair perfect for garden or conservatory seating.',
                image: 'https://plus.unsplash.com/premium_photo-1668073437554-b48d66e9f368?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmF0dGFuJTIwR2FyZGVuJTIwQ2hhaXJ8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '34',
                name: 'Bar Stool with Back',
                category: 'Chairs',
                price: 15000,
                description: 'Tall bar stool with padded backrest and footrest.',
                image: 'https://media.istockphoto.com/id/1145393402/photo/woodlands-bar-stool-with-white-background-henriksdal-bar-stool-with-backrest-bar-stool-with.webp?a=1&b=1&s=612x612&w=0&k=20&c=CmZfVf1Pe0LLuoC8cajgNtIR0bmyETCjj9PwgNUBzDI=',
                inStock: true,
                featured: false
            },
            {
                id: '35',
                name: 'Gaming Chair',
                category: 'Chairs',
                price: 25000,
                description: 'Ergonomic racing-style gaming chair with headrest and lumbar pillow.',
                image: 'https://images.unsplash.com/photo-1770194993269-2521ad916c23?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8RXJnb25vbWljJTIwcmFjaW5nLXN0eWxlJTIwZ2FtaW5nJTIwY2hhaXIlMjB3aXRoJTIwaGVhZHJlc3QlMjBhbmQlMjBsdW1iYXIlMjBwaWxsb3d8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },
            {
                id: '36',
                name: 'Ghost Chair',
                category: 'Chairs',
                price: 10000,
                description: 'Transparent acrylic chair that adds a modern, airy feel.',
                image: 'https://images.unsplash.com/photo-1670305358650-acedd6f49801?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8VHJhbnNwYXJlbnQlMjBhY3J5bGljJTIwY2hhaXIlMjB0aGF0JTIwYWRkcyUyMGElMjBtb2Rlcm4lMkMlMjBhaXJ5JTIwZmVlbHxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '37',
                name: 'Folding Wooden Chair',
                category: 'Chairs',
                price: 5000,
                description: 'Practical folding chair made of teak wood, easy to store.',
                image: 'https://images.unsplash.com/photo-1642688528647-9dfafccdc8e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rm9sZGluZyUyMFdvb2RlbiUyMENoYWlyfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '38',
                name: 'Peacock Chair',
                category: 'Chairs',
                price: 45000,
                description: 'Grand wicker peacock chair with high, flared back.',
                image: 'https://plus.unsplash.com/premium_photo-1664391909199-9af4d1fe9b99?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UGVhY29jayUyMENoYWlyfGVufDB8fDB8fHww',
                inStock: true,
                featured: true
            },
            {
                id: '39',
                name: 'Egg Chair',
                category: 'Chairs',
                price: 90000,
                description: 'Cocoon-like egg chair offering privacy and comfort.',
                image: 'https://media.istockphoto.com/id/1198123936/photo/basket-bird-nest-chair.webp?a=1&b=1&s=612x612&w=0&k=20&c=00X_-VuVx-8Uenc1h5aNK5c0e2GUOlGA-3AIbN8eENg=',
                inStock: true,
                featured: false
            },
            {
                id: '40',
                name: 'Bean Bag Chair',
                category: 'Chairs',
                price: 8000,
                description: 'Large, comfortable bean bag chair in soft microfiber.',
                image: 'https://plus.unsplash.com/premium_photo-1681980021035-5db5823c974b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmVhbiUyMEJhZyUyMENoYWlyfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '41',
                name: 'Rocking Chair',
                category: 'Chairs',
                price: 22000,
                description: 'Classic wooden rocking chair for relaxing on the porch.',
                image: 'https://images.unsplash.com/photo-1591935893481-4a5fa6671ec0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Um9ja2luZyUyMENoYWlyfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '42',
                name: 'Industrial Metal Chair',
                category: 'Chairs',
                price: 7000,
                description: 'Stackable metal chair with a distressed finish.',
                image: 'https://plus.unsplash.com/premium_photo-1770399303322-789960ef4c22?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8SW5kdXN0cmlhbCUyME1ldGFsJTIwQ2hhaXJ8ZW58MHx8MHx8fDA%3D',
                inStock: true,
                featured: false
            },

            // New Tables
            {
                id: '43',
                name: 'Glass Top Dining Table',
                category: 'Tables',
                price: 65000,
                description: 'Modern dining table with tempered glass top and chrome legs.',
                image: 'https://media.istockphoto.com/id/1087279808/photo/modern-glass-dining-table-with-place-settings.webp?a=1&b=1&s=612x612&w=0&k=20&c=DJ51TSNGijI-3cC6u8C8CtPx3XMebI4RnuJfIlGcx2o=',
                inStock: true,
                featured: false
            },
            {
                id: '44',
                name: 'Rustic Farmhouse Table',
                category: 'Tables',
                price: 85000,
                description: 'Solid wood farmhouse table with distressed finish.',
                image: 'https://images.unsplash.com/photo-1665217257552-49e7c2c68a97?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fFNvbGlkJTIwd29vZCUyMGZhcm1ob3VzZSUyMHRhYmxlJTIwd2l0aCUyMGRpc3RyZXNzZWQlMjBmaW5pc2guLi4ufGVufDB8fDB8fHww',
                inStock: true,
                featured: true
            },
            {
                id: '45',
                name: 'Nesting Coffee Tables',
                category: 'Tables',
                price: 25000,
                description: 'Set of modern nesting coffee tables.',
                image: 'https://images.unsplash.com/photo-1594000311835-6d564e5a46b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNvZmZlZSUyMHRhYmxlfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '46',
                name: 'Console Table',
                category: 'Tables',
                price: 18000,
                description: 'Slim console table for hallway or entryway.',
                image: 'https://images.unsplash.com/photo-1609879938030-31acdeded104?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q29uc29sZSUyMFRhYmxlfGVufDB8fDB8fHww',
                inStock: true,
                featured: false
            },
            {
                id: '47',
                name: 'Round Bistro Table',
                category: 'Tables',
                price: 12000,
                description: 'Small round table, perfect for intimate dining or cafes.',
                image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800',
                inStock: true,
                featured: false
            },
            {
                id: '48',
                name: 'Live Edge Dining Table',
                category: 'Tables',
                price: 150000,
                description: 'Unique live edge slab dining table on metal legs.',
                image: 'https://i.pinimg.com/1200x/39/48/e6/3948e6bcd2792ae22fe0262f17525876.jpg',
                inStock: true,
                featured: true
            },
            {
                id: '49',
                name: 'Folding Card Table',
                category: 'Tables',
                price: 8000,
                description: 'Portable folding table for games and extra seating.',
                image: 'https://images.unsplash.com/photo-1758960626443-ec4cd88cdbf8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Rm9sZGluZyUyMENhcmQlMjBUYWJsZXxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '50',
                name: 'Marble Side Table',
                category: 'Tables',
                price: 15000,
                description: 'Elegant side table with marble top and gold base.',
                image: 'https://i.pinimg.com/1200x/d0/47/b1/d047b19c36f4a84b1b682891bd608c4a.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '51',
                name: 'Drafting Table',
                category: 'Tables',
                price: 45000,
                description: 'Adjustable height and angle drafting table for artists.',
                image: 'https://i.pinimg.com/1200x/6c/c1/75/6cc17548175e08c39043cb14bc373bfa.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '52',
                name: 'Picnic Table',
                category: 'Tables',
                price: 20000,
                description: 'Classic wooden picnic table with attached benches.',
                image: 'https://i.pinimg.com/1200x/a4/16/34/a41634da0b99b16b4b3228640d348c8a.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '53',
                name: 'Bar Table',
                category: 'Tables',
                price: 22000,
                description: 'High-top bar table suitable for standing or bar stools.',
                image: 'https://i.pinimg.com/1200x/35/89/a8/3589a80ac1d5390c036b14996231e049.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '54',
                name: 'Vanity Table',
                category: 'Tables',
                price: 35000,
                description: 'Makeup vanity table with mirror and drawers.',
                image: 'https://images.unsplash.com/photo-1623922421696-21becc6b8410?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TWFrZXVwJTIwdmFuaXR5JTIwdGFibGUlMjB3aXRoJTIwbWlycm9yJTIwYW5kJTIwZHJhd2Vyc3xlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '55',
                name: 'Nightstand',
                category: 'Tables',
                price: 10000,
                description: 'Bedside nightstand with drawer for storage.',
                image: 'https://i.pinimg.com/1200x/d1/91/b2/d191b23e72c0ca2509f27c35016a2de2.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '56',
                name: 'Extendable Dining Table',
                category: 'Tables',
                price: 75000,
                description: 'Dining table that expands to accommodate more guests.',
                image: 'https://i.pinimg.com/1200x/fb/e8/ac/fbe8ac086e47b183b60de4838986d7c7.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '57',
                name: 'Acrylic Coffee Table',
                category: 'Tables',
                price: 28000,
                description: 'Clear acrylic coffee table for a floating effect.',
                image: 'https://images.unsplash.com/photo-1694679741124-cd87cf3f18aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fEFjcnlsaWMlMjBDb2ZmZWUlMjBUYWJsZXxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },

            // New Beds
            {
                id: '58',
                name: 'Queen Platform Bed',
                category: 'Beds',
                price: 45000,
                description: 'Low profile platform bed with modern aesthetic.',
                image: 'https://i.pinimg.com/1200x/cb/c9/ce/cbc9ce593d446e2e9fd91c08e09e611e.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '59',
                name: 'Canopy Bed',
                category: 'Beds',
                price: 95000,
                description: 'Dramatic four-poster canopy bed frame.',
                image: 'https://i.pinimg.com/736x/6b/c4/fe/6bc4fe9f0cfeb4a3dcfc4ffb9d8f8144.jpg',
                inStock: true,
                featured: true
            },
            {
                id: '60',
                name: 'Storage Bed',
                category: 'Beds',
                price: 65000,
                description: 'Bed frame with built-in drawers underneath.',
                image: 'https://i.pinimg.com/1200x/5f/4b/9b/5f4b9bb93b88e9f41a6a721dbc6a4be6.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '61',
                name: 'Upholstered Headboard Bed',
                category: 'Beds',
                price: 55000,
                description: 'Bed with soft upholstered headboard for reading.',
                image: 'https://i.pinimg.com/1200x/90/c4/02/90c402469dac420377a22b0f811f8f4c.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '62',
                name: 'Bunk Beds',
                category: 'Beds',
                price: 35000,
                description: 'Twin-over-twin bunk beds, great for kids rooms.',
                image: 'https://i.pinimg.com/736x/c2/8f/6e/c28f6ef0ec3ea81f17b53b2d72934f42.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '63',
                name: 'Daybed',
                category: 'Beds',
                price: 40000,
                description: 'Versatile daybed that doubles as a sofa.',
                image: 'https://i.pinimg.com/1200x/2a/63/76/2a63767f5cd1e49de7ffbe4a5d023608.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '64',
                name: 'Murphy Bed',
                category: 'Beds',
                price: 85000,
                description: 'Space-saving wall bed that folds up when not in use.',
                image: 'https://i.pinimg.com/1200x/20/c9/46/20c946b7aa93ab30a6226e5446b8a553.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '65',
                name: 'Sleigh Bed',
                category: 'Beds',
                price: 70000,
                description: 'Traditional sleigh bed with curved headboard and footboard.',
                image: 'https://i.pinimg.com/1200x/f9/e1/84/f9e1841f758a8c2c00164dc9cb236202.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '66',
                name: 'Metal Frame Bed',
                category: 'Beds',
                price: 25000,
                description: 'Simple and durable metal bed frame.',
                image: 'https://i.pinimg.com/736x/a0/d2/94/a0d294e738e6d5a192ac76487907e404.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '67',
                name: 'Floating Bed',
                category: 'Beds',
                price: 110000,
                description: 'Modern bed with hidden legs creating a floating illusion.',
                image: 'https://i.pinimg.com/1200x/9e/12/f6/9e12f67507d20b39f647b53cd8fd6043.jpg',
                inStock: true,
                featured: true
            },
            {
                id: '68',
                name: 'Rattan Headboard Bed',
                category: 'Beds',
                price: 58000,
                description: 'Boho style bed with natural rattan headboard.',
                image: 'https://i.pinimg.com/736x/8c/71/c6/8c71c61940fcb0cdbb232dfeedb95ca0.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '69',
                name: 'Adjustable Base Bed',
                category: 'Beds',
                price: 130000,
                description: 'Bed with motorized adjustable base for custom comfort.',
                image: 'https://i.pinimg.com/1200x/01/52/c0/0152c0cf30101b3b9a05bee4331c9dd3.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '70',
                name: 'Loft Bed with Desk',
                category: 'Beds',
                price: 45000,
                description: 'Loft bed with integrated desk underneath.',
                image: 'https://i.pinimg.com/736x/77/2d/65/772d651ed2269eea9d9000da28f503bc.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '71',
                name: 'Trundle Bed',
                category: 'Beds',
                price: 38000,
                description: 'Bed with a pull-out secondary bed underneath.',
                image: 'https://plus.unsplash.com/premium_photo-1683124695653-6146113a51ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VHJ1bmRsZSUyMEJlZHxlbnwwfHwwfHx8MA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '72',
                name: 'Round Bed',
                category: 'Beds',
                price: 150000,
                description: 'Unique circular bed for a bold statement.',
                image: 'https://i.pinimg.com/1200x/aa/4d/c8/aa4dc899423074592daec46dcdec176c.jpg',
                inStock: true,
                featured: false
            },

            // New Decor
            {
                id: '73',
                name: 'Ceramic Vase Set',
                category: 'Decor',
                price: 5000,
                description: 'Set of 3 minimalist ceramic vases.',
                image: 'https://i.pinimg.com/736x/35/bd/91/35bd91cf02b280fe3a97abeb0f06ae46.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '74',
                name: 'Abstract Canvas Art',
                category: 'Decor',
                price: 12000,
                description: 'Large abstract painting on canvas.',
                image: 'https://i.pinimg.com/736x/74/76/b8/7476b8fd75939605c60d99fbef89a7dc.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '75',
                name: 'Wool Area Rug',
                category: 'Decor',
                price: 25000,
                description: 'Hand-tufted wool area rug in neutral tones.',
                image: 'https://i.pinimg.com/1200x/4f/30/9e/4f309e053fc4e7f10d303b29cb8574ef.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '76',
                name: 'Decorative Throw Pillows',
                category: 'Decor',
                price: 3000,
                description: 'Set of geometric pattern throw pillows.',
                image: 'https://media.istockphoto.com/id/904535242/photo/luxury-sofa-and-pillow-in-living-room.webp?a=1&b=1&s=612x612&w=0&k=20&c=-o-U41r8nJMOnKc2XRPhx95lcdcGAQfA-Xj97KSKUUY=',
                inStock: true,
                featured: false
            },
            {
                id: '77',
                name: 'Table Lamp',
                category: 'Decor',
                price: 8000,
                description: 'Modern ceramic table lamp with linen shade.',
                image: 'https://i.pinimg.com/736x/18/33/9d/18339d3396562a14d743b2c6ca9fe79d.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '78',
                name: 'Wall Clock',
                category: 'Decor',
                price: 45000,
                description: 'Oversized industrial style wall clock.',
                image: 'https://i.pinimg.com/1200x/8a/ea/f7/8aeaf7db05a15dc9b68843233af10bd4.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '79',
                name: 'Potted Fiddle Leaf Fig',
                category: 'Decor',
                price: 6000,
                description: 'Artificial large fiddle leaf fig plant in basket.',
                image: 'https://i.pinimg.com/736x/08/cc/10/08cc10c07e90b6549f6d607c7a6966d4.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '80',
                name: 'Candle Holder Set',
                category: 'Decor',
                price: 2500,
                description: 'Gold finish metal candle holders.',
                image: 'https://i.pinimg.com/1200x/c6/26/53/c6265347eeca2d913141bdc13fc27f1b.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '81',
                name: 'Macrame Wall Hanging',
                category: 'Decor',
                price: 3500,
                description: 'Handmade cotton macrame wall decor.',
                image: 'https://i.pinimg.com/1200x/c4/ae/a3/c4aea368f013807a537f7e4b090b3bd0.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '82',
                name: 'Decorative Tray',
                category: 'Decor',
                price: 4000,
                description: 'Marble and brass serving tray for ottoman or table.',
                image: 'https://images.unsplash.com/photo-1767469852365-7e120172744c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
                inStock: true,
                featured: false
            },
            {
                id: '83',
                name: 'Floor Mirror',
                category: 'Decor',
                price: 18000,
                description: 'Full length leaning floor mirror.',
                image: 'https://i.pinimg.com/736x/45/5c/ce/455cce99e3caabeef2be853f5243dbd6.jpg',
                inStock: true,
                featured: true
            },
            {
                id: '84',
                name: 'Sculpture Art',
                category: 'Decor',
                price: 9000,
                description: 'Modern bronze sculpture for mantelpiece.',
                image: 'https://i.pinimg.com/1200x/e9/ba/c6/e9bac669df3f1a615764f17685533eed.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '85',
                name: 'Woven Basket',
                category: 'Decor',
                price: 3000,
                description: 'Seagrass belly basket for storage or plants.',
                image: 'https://i.pinimg.com/1200x/2b/3d/0e/2b3d0ec5bf35eaadabeeb81f0203d0c2.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '86',
                name: 'Curtains',
                category: 'Decor',
                price: 5500,
                description: 'Blackout velvet curtains, set of 2 panels.',
                image: 'https://i.pinimg.com/1200x/b5/c1/1e/b5c11ec3468aa63dc06bc33ade2fd17d.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '87',
                name: 'Chandelier',
                category: 'Decor',
                price: 35000,
                description: 'Crystal chandelier lighting fixture.',
                image: 'https://i.pinimg.com/736x/91/57/da/9157daa9225dbf0087997497834c3789.jpg',
                inStock: true,
                featured: true
            },

            // New Storage
            {
                id: '88',
                name: 'Industrial Bookshelf',
                category: 'Storage',
                price: 25000,
                description: 'Wood and metal open bookshelf.',
                image: 'https://i.pinimg.com/1200x/15/c8/9b/15c89bdebaddf6d5d66e432f4d96a1be.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '89',
                name: 'Shoe Cabinet',
                category: 'Storage',
                price: 12000,
                description: 'Entryway shoe storage cabinet with tilt drawers.',
                image: 'https://i.pinimg.com/1200x/d6/e1/63/d6e1633f23032370b81f1a346db3ffb1.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '90',
                name: 'Wall Shelves',
                category: 'Storage',
                price: 4000,
                description: 'Set of 3 floating wall shelves.',
                image: 'https://i.pinimg.com/1200x/61/d5/3c/61d53cf306c370961771e1a8aadaad34.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '91',
                name: 'Storage Bench',
                category: 'Storage',
                price: 15000,
                description: 'Upholstered bench with flip-top storage.',
                image: 'https://i.pinimg.com/736x/77/62/07/7762077dd6740156d44e8b9af8ff44fb.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '92',
                name: 'Filing Cabinet',
                category: 'Storage',
                price: 18000,
                description: '3-drawer locking metal filing cabinet.',
                image: 'https://i.pinimg.com/1200x/6c/b8/10/6cb810367eb15b605597c9bd2f742e9a.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '93',
                name: 'Kitchen Pantry',
                category: 'Storage',
                price: 35000,
                description: 'Freestanding kitchen pantry cabinet.',
                image: 'https://i.pinimg.com/1200x/51/ed/3c/51ed3cb2e391e568e8456a42138feced.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '94',
                name: 'Toy Chest',
                category: 'Storage',
                price: 8000,
                description: 'Wooden toy box with safety hinge.',
                image: 'https://i.pinimg.com/1200x/c2/3d/0e/c23d0ec5bb88ddd73aa415c29d1ca1c0.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '95',
                name: 'Credenza',
                category: 'Storage',
                price: 45000,
                description: 'Mid-century modern sideboard credenza.',
                image: 'https://i.pinimg.com/736x/c9/9d/60/c99d606e808b1e878a910b6892d6df16.jpg',
                inStock: true,
                featured: true
            },
            {
                id: '96',
                name: 'Magazine Rack',
                category: 'Storage',
                price: 2500,
                description: 'Leather and metal magazine holder.',
                image: 'https://i.pinimg.com/1200x/af/aa/96/afaa963b479fe58c4b30631415ee30c6.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '97',
                name: 'Corner Shelf unit',
                category: 'Storage',
                price: 9000,
                description: '5-tier corner shelving unit.',
                image: 'https://i.pinimg.com/736x/90/c9/de/90c9de7518fb5f60ec0c78318d12fc2c.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '98',
                name: 'Under Bed Storage',
                category: 'Storage',
                price: 3000,
                description: 'Rolling storage bins for under bed use.',
                image: 'https://i.pinimg.com/1200x/1e/06/6c/1e066cf6cae64d60b171000365f51605.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '99',
                name: 'Wine Rack',
                category: 'Storage',
                price: 6000,
                description: 'Tabletop wine rack holding 6 bottles.',
                image: 'https://i.pinimg.com/1200x/ee/9c/29/ee9c29cad70e88f73b66d6dac159c73e.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '100',
                name: 'Buffet Table',
                category: 'Storage',
                price: 40000,
                description: 'Dining room buffet with wine storage.',
                image: 'https://i.pinimg.com/1200x/be/4a/4a/be4a4ac2571727239464829124772efa.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '101',
                name: 'Locker Cabinet',
                category: 'Storage',
                price: 15000,
                description: 'Metal locker style storage cabinet.',
                image: 'https://i.pinimg.com/1200x/56/9f/b3/569fb3256d2483a7548a7e27c1fb73f9.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '102',
                name: 'Cube Organizer',
                category: 'Storage',
                price: 8000,
                description: '9-cube storage organizer unit.',
                image: 'https://i.pinimg.com/1200x/f7/20/b5/f720b5b375b5d6c71a6e328ffdfbdd78.jpg',
                inStock: true,
                featured: false
            },
            {
                id: '103',
                name: 'Basket Set',
                category: 'Storage',
                price: 4500,
                description: 'Nested set of 3 woven storage baskets.',
                image: 'https://i.pinimg.com/1200x/3d/f6/1f/3df61fa4aa432043a1e6807f12a912d6.jpg',
                inStock: true,
                featured: false
            }
        ];

        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
}

// Get all products
function getProducts() {
    initializeProducts();
    return JSON.parse(localStorage.getItem('products'));
}

// Get product by ID
function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

// Get featured products
function getFeaturedProducts() {
    const products = getProducts();
    return products.filter(p => p.featured);
}

// Get products by category
function getProductsByCategory(category) {
    const products = getProducts();
    if (category === 'all' || !category) return products;
    return products.filter(p => p.category === category);
}

// Get all categories
function getCategories() {
    const products = getProducts();
    const categories = [...new Set(products.map(p => p.category))];
    return ['All', ...categories];
}

// Search products
function searchProducts(query) {
    const products = getProducts();
    const lowerQuery = query.toLowerCase();
    return products.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery)
    );
}

// Add new product (admin only)
function addProduct(productData) {
    const products = getProducts();
    const newProduct = {
        id: Date.now().toString(),
        ...productData,
        inStock: true
    };
    products.push(newProduct);
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
}

// Update product (admin only)
function updateProduct(id, productData) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
        products[index] = { ...products[index], ...productData };
        localStorage.setItem('products', JSON.stringify(products));
        return products[index];
    }
    return null;
}

// Delete product (admin only)
function deleteProduct(id) {
    const products = getProducts();
    const filteredProducts = products.filter(p => p.id !== id);
    localStorage.setItem('products', JSON.stringify(filteredProducts));
    return true;
}

// Initialize products on load
initializeProducts();
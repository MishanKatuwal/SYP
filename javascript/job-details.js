document.addEventListener('DOMContentLoaded', function() {
    // Get job ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('id');
    
    if (jobId) {
        // In a real application, you would fetch job details from an API
        // For demo purposes, we'll use mock data
        fetchJobDetails(jobId);
    }
    
    // Apply button click
    const applyBtn = document.querySelector('.apply-card .btn-primary');
    
    if (applyBtn) {
        applyBtn.addEventListener('click', function() {
            const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
            
            if (!isLoggedIn) {
                // Redirect to login page
                window.location.href = `login.html?redirect=job-details.html?id=${jobId}`;
                return;
            }
            
            // Show application form
            showApplicationForm();
        });
    }
});

function fetchJobDetails(jobId) {
    // In a real application, you would fetch job details from an API
    // For demo purposes, we'll use mock data
    const jobData = getJobData(jobId);
    
    if (jobData) {
        updateJobDetails(jobData);
    } else {
        // Job not found
        showNotFound();
    }
}

function getJobData(jobId) {
    // Mock job data
    const jobs = {
        '1': {
            id: 1,
            title: 'Frontend Developer needed for E-commerce Website',
            postedDate: 'March 15, 2025',
            location: 'Remote',
            views: 42,
            proposals: 15,
            budget: '$2,000 - $3,000',
            duration: '2-3 weeks',
            experience: 'Intermediate',
            type: 'Fixed Price',
            description: `
                <p>We are looking for an experienced frontend developer to build a responsive e-commerce website using React.</p>
                
                <h3>Project Details:</h3>
                <ul>
                    <li>Build a modern, responsive e-commerce website</li>
                    <li>Implement user authentication and shopping cart functionality</li>
                    <li>Integrate with our existing backend API</li>
                    <li>Ensure cross-browser compatibility</li>
                    <li>Optimize for performance and SEO</li>
                </ul>
                
                <h3>Requirements:</h3>
                <ul>
                    <li>Strong experience with React and modern JavaScript</li>
                    <li>Proficiency in CSS and responsive design</li>
                    <li>Experience with e-commerce websites or similar projects</li>
                    <li>Good understanding of web performance optimization</li>
                    <li>Ability to write clean, maintainable code</li>
                </ul>
                
                <h3>Deliverables:</h3>
                <ul>
                    <li>Complete frontend codebase with documentation</li>
                    <li>Responsive design that works on mobile, tablet, and desktop</li>
                    <li>Integration with backend API</li>
                    <li>Testing and bug fixes</li>
                </ul>
            `,
            skills: ['React', 'JavaScript', 'CSS', 'Responsive Design', 'E-commerce'],
            client: {
                name: 'TechSolutions Inc.',
                rating: 4.8,
                reviews: 24,
                location: 'United States',
                memberSince: 'January 2023',
                jobsPosted: 15,
                hireRate: '85%'
            }
        },
        '2': {
            id: 2,
            title: 'Logo Design for New Fitness Brand',
            postedDate: 'March 18, 2025',
            location: 'Remote',
            views: 36,
            proposals: 22,
            budget: '$300 - $500',
            duration: '1 week',
            experience: 'Intermediate',
            type: 'Fixed Price',
            description: `
                <p>Need a modern, clean logo design for a new fitness brand targeting young professionals.</p>
                
                <h3>Project Details:</h3>
                <ul>
                    <li>Create a modern, clean logo for a fitness brand called "FitPeak"</li>
                    <li>Target audience is young professionals aged 25-35</li>
                    <li>The logo should work well across different platforms and merchandise</li>
                    <li>Provide logo in various formats (AI, EPS, PNG, JPG)</li>
                </ul>
                
                <h3>Brand Values:</h3>
                <ul>
                    <li>Energetic and motivational</li>
                    <li>Modern and clean aesthetic</li>
                    <li>Professional but approachable</li>
                    <li>Focus on holistic fitness and wellness</li>
                </ul>
                
                <h3>Deliverables:</h3>
                <ul>
                    <li>Main logo in color</li>
                    <li>Black and white version</li>
                    <li>Logo variations (horizontal, vertical, icon only)</li>
                    <li>All source files and various formats</li>
                </ul>
            `,
            skills: ['Logo Design', 'Branding', 'Adobe Illustrator', 'Graphic Design'],
            client: {
                name: 'FitLife Brands',
                rating: 4.9,
                reviews: 17,
                location: 'Canada',
                memberSince: 'October 2022',
                jobsPosted: 8,
                hireRate: '90%'
            }
        }
    };
    
    return jobs[jobId];
}

function updateJobDetails(jobData) {
    // Update page title
    document.title = `${jobData.title} - Karyam`;
    
    // Update job header
    document.getElementById('job-title').textContent = jobData.title;
    document.getElementById('job-posted-date').textContent = jobData.postedDate;
    document.getElementById('job-location').textContent = jobData.location;
    document.getElementById('job-views').textContent = jobData.views;
    document.getElementById('job-proposals').textContent = jobData.proposals;
    
    // Update job overview
    document.getElementById('job-budget').textContent = jobData.budget;
    document.getElementById('job-duration').textContent = jobData.duration;
    document.getElementById('job-experience').textContent = jobData.experience;
    document.getElementById('job-type').textContent = jobData.type;
    
    // Update job description
    document.getElementById('job-description-content').innerHTML = jobData.description;
    
    // Update job skills
    const skillsList = document.getElementById('job-skills-list');
    skillsList.innerHTML = '';
    
    jobData.skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.textContent = skill;
        skillsList.appendChild(skillTag);
    });
    
    // Update client info
    document.getElementById('client-name').textContent = jobData.client.name;
    document.getElementById('client-rating').textContent = jobData.client.rating;
    document.getElementById('client-reviews').textContent = jobData.client.reviews;
    document.getElementById('client-location').textContent = jobData.client.location;
    document.getElementById('client-member-since').textContent = jobData.client.memberSince;
    document.getElementById('client-jobs-posted').textContent = jobData.client.jobsPosted;
    document.getElementById('client-hire-rate').textContent = jobData.client.hireRate;
}

function showNotFound() {
    const mainContent = document.querySelector('.job-details-content');
    
    mainContent.innerHTML = `
        <div class="not-found">
            <div class="not-found-icon">
                <i class="fas fa-search"></i>
            </div>
            <h2>Job Not Found</h2>
            <p>The job you're looking for doesn't exist or has been removed.</p>
            <a href="job-listing.html" class="btn btn-primary">Browse Jobs</a>
        </div>
    `;
    
    // Add CSS
    const style = document.createElement('style');
    style.textContent = `
        .not-found {
            text-align: center;
            padding: 4rem 2rem;
            background-color: white;
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
        }
        
        .not-found-icon {
            width: 80px;
            height: 80px;
            background-color: rgba(79, 70, 229, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1.5rem;
        }
        
        .not-found-icon i {
            font-size: 2rem;
            color: var(--primary-color);
        }
        
        .not-found h2 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
        }
        
        .not-found p {
            color: var(--gray-color);
            margin-bottom: 2rem;
        }
    `;
    
    document.head.appendChild(style);
}

function showApplicationForm() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Apply for Job</h2>
                <button class="modal-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <form id="application-form">
                    <div class="form-group">
                        <label for="cover-letter">Cover Letter</label>
                        <textarea id="cover-letter" rows="6" placeholder="Introduce yourself and explain why you're a good fit for this job..."></textarea>
                    </div>
                    <div class="form-group">
                        <label for="bid-amount">Bid Amount</label>
                        <div class="input-with-icon">
                            <i class="fas fa-dollar-sign"></i>
                            <input type="number" id="bid-amount" placeholder="Enter your bid amount">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="delivery-time">Delivery Time</label>
                        <select id="delivery-time">
                            <option value="">Select delivery time</option>
                            <option value="1">1 day</option>
                            <option value="3">3 days</option>
                            <option value="7">1 week</option>
                            <option value="14">2 weeks</option>
                            <option value="30">1 month</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Attachments</label>
                        <div class="file-upload">
                            <input type="file" id="attachments" multiple>
                            <label for="attachments">
                                <i class="fas fa-cloud-upload-alt"></i>
                                <span>Upload Files</span>
                            </label>
                        </div>
                        <div class="file-list"></div>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Submit Proposal</button>
                </form>
            </div>
        </div>
    `;
    
    // Add to DOM
    document.body.appendChild(modal);
    
    // Add CSS
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s;
        }
        
        .modal-content {
            background-color: white;
            border-radius: var(--border-radius);
            width: 100%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
            animation: slideIn 0.3s;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid var(--light-gray);
        }
        
        .modal-header h2 {
            font-size: 1.5rem;
            margin-bottom: 0;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.25rem;
            cursor: pointer;
            color: var(--gray-color);
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        .file-upload {
            position: relative;
            margin-bottom: 1rem;
        }
        
        .file-upload input {
            position: absolute;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
        }
        
        .file-upload label {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            border: 2px dashed var(--light-gray);
            border-radius: var(--border-radius);
            cursor: pointer;
            transition: var(--transition);
        }
        
        .file-upload label:hover {
            border-color: var(--primary-color);
        }
        
        .file-upload i {
            font-size: 2rem;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .file-list {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .file-item {
            display: flex;
            align-items: center;
            padding: 0.5rem;
            background-color: var(--lighter-gray);
            border-radius: var(--border-radius);
        }
        
        .file-item i {
            margin-right: 0.5rem;
            color: var(--primary-color);
        }
        
        .file-item span {
            flex: 1;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .file-item button {
            background: none;
            border: none;
            color: var(--danger-color);
            cursor: pointer;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        
        textarea {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--light-gray);
            border-radius: var(--border-radius);
            font-size: 1rem;
            font-family: inherit;
            resize: vertical;
        }
        
        select {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--light-gray);
            border-radius: var(--border-radius);
            font-size: 1rem;
            appearance: none;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: right 0.75rem center;
            background-size: 16px;
        }
    `;
    
    document.head.appendChild(style);
    
    // Close modal
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // File upload
    const fileInput = document.getElementById('attachments');
    const fileList = document.querySelector('.file-list');
    
    fileInput.addEventListener('change', function() {
        fileList.innerHTML = '';
        
        for (let i = 0; i < this.files.length; i++) {
            const file = this.files[i];
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.innerHTML = `
                <i class="fas fa-file"></i>
                <span>${file.name}</span>
                <button type="button" class="file-remove">
                    <i class="fas fa-times"></i>
                </button>
            `;
            fileList.appendChild(fileItem);
            
            // Remove file
            const removeBtn = fileItem.querySelector('.file-remove');
            removeBtn.addEventListener('click', function() {
                fileItem.remove();
            });
        }
    });
    
    // Form submission
    const applicationForm = document.getElementById('application-form');
    
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const coverLetter = document.getElementById('cover-letter').value;
        const bidAmount = document.getElementById('bid-amount').value;
        const deliveryTime = document.getElementById('delivery-time').value;
        
        // Validate form
        if (!coverLetter || !bidAmount || !deliveryTime) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            modal.remove();
            showSuccessMessage();
        }, 1000);
    });
}

function showSuccessMessage() {
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-icon">
            <i class="fas fa-check"></i>
        </div>
        <h2>Application Submitted!</h2>
        <p>Your proposal has been successfully submitted. The client will review it and get back to you soon.</p>
        <button class="btn btn-primary">View My Proposals</button>
    `;
    
    // Add to DOM
    document.body.appendChild(successMessage);
    
    // Add CSS
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s;
            padding: 2rem;
            text-align: center;
        }
        
        .success-icon {
            width: 80px;
            height: 80px;
            background-color: var(--success-color);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1.5rem;
        }
        
        .success-icon i {
            font-size: 2rem;
            color: white;
        }
        
        .success-message h2 {
            font-size: 1.75rem;
            margin-bottom: 1rem;
            color: white;
        }
        
        .success-message p {
            color: rgba(255, 255, 255, 0.9);
            margin-bottom: 2rem;
            max-width: 500px;
        }
    `;
    
    document.head.appendChild(style);
    
    // Close message when clicking button
    const closeBtn = successMessage.querySelector('.btn');
    closeBtn.addEventListener('click', function() {
        successMessage.remove();
    });
}
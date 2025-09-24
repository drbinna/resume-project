// Define Variables
let myName = "Obinna Amadi";
let myEmail = "obinnaamadie@oru.edu";
let portfolioUrl = "https://huggingface.co/drbinna";
let title = "Student";
let experience = "Helpdesk and AI Projects Intern, Cloud Practitioner";
let education = "Oral Roberts University";
let skills = ["AWS", "Python", "Machine Learning", "Docker", "Kubernetes", "Terraform", "AI Model Deployment", "Data Engineering"];

// Connect Variables to the HTML (ligaments)
document.getElementById("my-name").textContent = myName;
document.getElementById("my-email").textContent = myEmail;
document.getElementById("huggingface-link").href = portfolioUrl;
document.getElementById("title").textContent = title;
document.getElementById("experience").textContent = experience;
document.getElementById("education").textContent = education;

// Create interactive skills buttons
const skillsContainer = document.getElementById("skills-container");
const descriptionBox = document.getElementById("skill-description");
const descriptionText = document.getElementById("description-text");

// Define how each skill is utilized in professional roles
const skillUtilization = {
    "AWS": "Used to architect scalable cloud infrastructure, manage EC2 instances, configure S3 storage, implement IAM security policies, and deploy applications using services like Lambda, ECS, and RDS.",
    "Python": "Utilized for building AI/ML models with TensorFlow/PyTorch, creating data pipelines, developing APIs with Flask/Django, automating cloud deployments, and processing large datasets.",
    "Machine Learning": "Applied to build predictive models, implement recommendation systems, perform data analysis and pattern recognition, create computer vision solutions, and develop intelligent automation systems.",
    "Docker": "Used to containerize applications for consistent deployment environments, create microservices architecture, package ML models for deployment, and ensure portability across development and production.",
    "Kubernetes": "Employed to orchestrate containerized applications at scale, manage auto-scaling and load balancing, deploy ML models in production, and maintain high availability systems.",
    "Terraform": "Utilized to define cloud infrastructure as code, automate AWS resource provisioning, manage environment consistency, and implement version-controlled infrastructure changes.",
    "AI Model Deployment": "Applied to deploy ML models to production using MLflow, create model serving APIs, implement A/B testing for models, monitor model performance, and manage model versioning.",
    "Data Engineering": "Used to build ETL pipelines, design data warehouses, process streaming data with Apache Kafka, optimize database performance, and create data architectures for ML workflows."
};

skills.forEach(skill => {
    const skillButton = document.createElement("button");
    skillButton.textContent = skill;
    skillButton.className = "skill-button";
    
    // Add click event to show utilization description
    skillButton.addEventListener("click", function() {
        // Show the description box
        descriptionBox.style.display = "block";
        
        // Update the description text
        descriptionText.innerHTML = `<strong>${skill}:</strong> ${skillUtilization[skill]}`;
        
        // Highlight the active button
        document.querySelectorAll('.skill-button').forEach(btn => {
            btn.style.backgroundColor = "#404040";
            btn.style.transform = "translateY(0)";
        });
        
        skillButton.style.backgroundColor = "#4CAF50";
        skillButton.style.transform = "translateY(-2px)";
        
        // Scroll to description if needed
        descriptionBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    
    skillsContainer.appendChild(skillButton);
});
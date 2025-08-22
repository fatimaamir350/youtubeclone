 const videos = [
            {
                id: 1,
                title: "JavaScript Crash Course For Beginners",
                channel: "Traversy Meadia",
                views: "2.4M",
                time: "5 years ago",
                duration: "15:30",
                thumbnail: "https://i.ytimg.com/vi/hdI2bqOjy3c/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording.mp4",
                link: "https://www.youtube.com/watch?v=hdI2bqOjy3c",
                channelImg: "assets/img1.jpg",
                tags: ["javascript", "tutorial"]
            },
            {
                
                id: 2,
                title: "JavaScript Programming - Full Course",
                channel: "freecodecamp.org",
                views: "8.3M",
                time: "1 year ago",
                duration: "1:23:45",
                thumbnail: "https://i.ytimg.com/vi/jS4aFq5-91M/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-2.mp4",
                link: "https://www.youtube.com/watch?v=jS4aFq5-91M",
                channelImg: "assets/img2.jpg",
                tags: ["webdev","javascript", "tuturiols"]
            },
            {
                id: 3,
                title: "Navbar & Home Section - HTML CSS JavaScript Tutorial",
                channel: "Web Dev Simplified",
                views: "345K",
                time: "6 months ago",
                duration: "25:18",
                thumbnail: "https://i.ytimg.com/vi/1PnVor36_40/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-3.mp4",
                link: "https://www.youtube.com/watch?v=1PnVor36_40",
                channelImg: "assets/img3.jpg",
                tags: [ "webdev", "tutorial"]
            },
            {
                id: 4,
                title: "Learn JavaScript - Full Course for Beginners",
                channel: "freeCodeCamp.org",
                views: "12M",
                time: "2 years ago",
                duration: "3:26:43",
                thumbnail: "https://i.ytimg.com/vi/PkZNo7MFNFg/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-4.mp4",
                link: "https://www.youtube.com/watch?v=PkZNo7MFNFg",
                channelImg: "assets/img2.jpg",
                tags: ["javascript", "tutorial"]
            },
            {
                id: 5,
                title: "HTML & CSS Full Course - Beginner to Pro (2023)",
                channel: "Apnacollage",
                views: "1.2M",
                time: "8 months ago",
                duration: "8:10:43",
                thumbnail: "https://i.ytimg.com/vi/HcOc7P5BMi4/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-5.mp4",
                link: "https://www.youtube.com/watch?v=HcOc7P5BMi4",
                channelImg: "assets/img4.jpg",
                tags: ["webdev", "tutorial"]
            },
            {
                id: 6,
                title: "React Tutorial in Hindi 🔥🔥",
                channel: "CodewithHarry",
                views: "156K",
                time: "3 months ago",
                duration: "1:02:15",
                thumbnail: "https://i.ytimg.com/vi/RGKi6LSPDLU/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-6.mp4",
                link: "https://www.youtube.com/watch?v=RGKi6LSPDLU",
                channelImg: "assets/img5.jpg",
                tags: ["reactjs", "webdev","tuturiol"]
            },
            {
                id: 7,
                title: "Angular Tutorial - 1 - Introduction",
                channel: "codevolution",
                views: "87K",
                time: "1 month ago",
                duration: "33:45",
                thumbnail: "https://i.ytimg.com/vi/0eWrpsCLMJQ/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-7.mp4",
                link: "https://www.youtube.com/watch?v=0eWrpsCLMJQ",
                channelImg: "assets/img6.jpg",
                tags: [ "tutorial"]
            },
            {
                id: 8,
                title: "COMPLETE Full Stack Development Roadmap 2023",
                channel: "Drave Gray",
                views: "543K",
                time: "4 months ago",
                duration: "12:20",
                thumbnail: "https://i.ytimg.com/vi/EfAl9bwzVZk/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-8.mp4",
                link: "https://www.youtube.com/watch?v=EfAl9bwzVZk",
                channelImg: "assets/img7.jpg",
                tags: ["roadmap", "webdev"]
            },
            // {
            //     id: 9,
            //     title: "JavaScript Crash Course For Beginners",
            //     channel: "Traversy Media",
            //     views: "3.2M",
            //     time: "3 years ago",
            //     duration: "1:40:30",
            //     thumbnail: "https://i.ytimg.com/vi/hdI2bqOjy3c/maxresdefault.jpg",
            //     preview: "https://assets.codepen.io/3364143/screen-recording-3.mp4",
            //     link: "https://www.youtube.com/watch?v=hdI2bqOjy3c",
            //     channelImg: "https://yt3.ggpht.com/ytc/AIdro_k3d1X3X3X3X3X3X3X3X3X3X3X3X3X3X3X3X3=s68-c-k-c0x00ffffff-no-rj",
            //     tags: ["javascript", "tutorial"]
            // },
            // {
            //     id: 10,
            //     title: "Laravel 8 From Scratch",
            //     channel: "Laravel Daily",
            //     views: "450K",
            //     time: "1 year ago",
            //     duration: "4:15:20",
            //     thumbnail: "https://i.ytimg.com/vi/1PnVor36_40/maxresdefault.jpg",
            //     preview: "https://assets.codepen.io/3364143/screen-recording-6.mp4",
            //     link: "https://www.youtube.com/watch?v=1PnVor36_40",
            //     channelImg: "https://yt3.ggpht.com/ytc/AIdro_k3d1X3X3X3X3X3X3X3X3X3X3X3X3X3X3X3X3=s68-c-k-c0x00ffffff-no-rj",
            //     tags: ["laravel", "webdev", "tutorial"]
            // },
            {
                id: 11,
                title: "C# Tutorial - Full Course for Beginners",
                channel: "freeCodeCamp.org",
                views: "1.8M",
                time: "2 years ago",
                duration: "4:31:08",
                thumbnail: "https://i.ytimg.com/vi/GhQdlIFylQ8/maxresdefault.jpg",
                preview: "https://assets.codepen.io/3364143/screen-recording-4.mp4",
                link: "https://www.youtube.com/watch?v=GhQdlIFylQ8",
                channelImg: "assets/img2.jpg",
                tags: ["csharp", "tutorial"]
            },
            // {
            //     id: 12,
            //     title: "Taarak Mehta Ka Ooltah Chashmah - Best Episodes",
            //     channel: "SAB TV",
            //     views: "15.2M",
            //     time: "2 years ago",
            //     duration: "45:20",
            //     thumbnail: "https://i.ytimg.com/vi/jS4aFq5-91M/maxresdefault.jpg",
            //     preview: "https://assets.codepen.io/3364143/screen-recording-2.mp4",
            //     link: "https://www.youtube.com/watch?v=jS4aFq5-91M",
            //     channelImg: "https://yt3.ggpht.com/ytc/AIdro_m9Y7H4JdCg2o7QZ4J2Z3Z3Z3Z3Z3Z3Z3Z3Z3=s68-c-k-c0x00ffffff-no-rj",
            //     tags: ["comedy", "series"]
            // }
        ];
        
     
        function renderVideos(videosToRender) {
            const container = document.getElementById('videos-container');
            container.innerHTML = '';
            
            videosToRender.forEach(video => {
                const videoCard = document.createElement('div');
                videoCard.className = 'video-card';
                videoCard.innerHTML = `
                    <a href="${video.link}" target="_blank" class="video-link">
                        <div class="thumbnail-container">
                            <img src="${video.thumbnail}" alt="Video Thumbnail" class="thumbnail">
                            <video class="video-preview" muted loop>
                                <source src="${video.preview}" type="video/mp4">
                            </video>
                            <div class="duration">${video.duration}</div>
                        </div>
                        <div class="video-details">
                            <div class="channel-icon">
                                <img src="${video.channelImg}" alt="Channel Icon">
                            </div>
                            <div class="video-info">
                                <div class="video-title">${video.title}</div>
                                <div class="channel-name">${video.channel}</div>
                                <div class="video-stats">
                                    <span>${video.views} views</span>
                                    <span>•</span>
                                    <span>${video.time}</span>
                                </div>
                            </div>
                        </div>
                    </a>
                `;
                container.appendChild(videoCard);
            });
            
           
            addVideoHoverListeners();
        }
        
     
        function addVideoHoverListeners() {
            const videoCards = document.querySelectorAll('.video-card');
            
            videoCards.forEach(card => {
                const videoPreview = card.querySelector('.video-preview');
                
                card.addEventListener('mouseenter', () => {
                    videoPreview.play();
                });
                
                card.addEventListener('mouseleave', () => {
                    videoPreview.pause();
                    videoPreview.currentTime = 0;
                });
            });
        }
        
     
        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }
        
        
        document.getElementById('search-btn').addEventListener('click', performSearch);
        document.getElementById('search-input').addEventListener('keyup', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        function performSearch() {
            const searchTerm = document.getElementById('search-input').value.toLowerCase();
            
            if (searchTerm.trim() === '') {
                renderVideos(videos);
                showNotification("Showing all videos");
                return;
            }
            
            const filteredVideos = videos.filter(video => 
                video.title.toLowerCase().includes(searchTerm) || 
                video.channel.toLowerCase().includes(searchTerm) ||
                video.tags.some(tag => tag.includes(searchTerm))
            );
            
            renderVideos(filteredVideos);
            showNotification(`Found ${filteredVideos.length} videos matching "${searchTerm}"`);
        }
        
       
        document.querySelector('.menu-icon').addEventListener('click', function() {
            const sidebar = document.querySelector('.sidebar');
            const mainContent = document.querySelector('.main-content');
            
            if (sidebar.style.width === '0px' || sidebar.style.width === '') {
                sidebar.style.width = '240px';
                mainContent.style.marginLeft = '240px';
                mainContent.style.width = 'calc(100% - 240px)';
            } else {
                sidebar.style.width = '0';
                mainContent.style.marginLeft = '0';
                mainContent.style.width = '100%';
            }
        });
        
    
        document.querySelectorAll('.category-item').forEach(item => {
            item.addEventListener('click', function() {
             
                document.querySelectorAll('.category-item').forEach(el => {
                    el.classList.remove('active');
                });
                
             
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                if (category === 'all') {
                    renderVideos(videos);
                    showNotification("Showing all videos");
                } else {
                    const filteredVideos = videos.filter(video => 
                        video.tags.some(tag => tag === category)
                    );
                    
                    renderVideos(filteredVideos);
                    showNotification(`Showing ${category} videos`);
                }
            });
        });
        
    
        document.addEventListener('DOMContentLoaded', () => {
            renderVideos(videos);
        });



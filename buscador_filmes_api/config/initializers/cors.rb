allowed_origins = ENV.fetch("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
                     .split(",")
                     .map(&:strip)
                     .reject(&:empty?)

Rails.application.config.middleware.insert_before 0, Rack::Cors do
    allow do
        origins (*allowed_origins)
    
        resource "/api/*",
            headers: :any,
            methods: [:get, :options, :head]
    end
end
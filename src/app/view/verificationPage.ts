export const verificationPageHtml = (status: 'success' | 'error', message: string) => {
  const isSuccess = status === 'success';
  
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification - Taskopedia</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .container { 
            background: white; 
            border-radius: 16px; 
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            max-width: 500px; 
            width: 100%;
            overflow: hidden;
        }
        .header { 
            background: ${isSuccess ? 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)' : 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)'}; 
            padding: 40px 30px; 
            text-align: center; 
            color: white;
        }
        .icon { 
            font-size: 64px; 
            margin-bottom: 20px; 
            display: block;
        }
        .title { 
            font-size: 28px; 
            font-weight: bold; 
            margin-bottom: 10px; 
        }
        .subtitle { 
            font-size: 16px; 
            opacity: 0.9; 
        }
        .content { 
            padding: 40px 30px; 
            text-align: center; 
        }
        .message { 
            color: #333; 
            font-size: 18px; 
            line-height: 1.6; 
            margin-bottom: 30px; 
        }
        .actions { 
            margin-top: 30px; 
        }
        .btn { 
            display: inline-block; 
            padding: 15px 30px; 
            border-radius: 8px; 
            text-decoration: none; 
            font-weight: bold; 
            font-size: 16px; 
            margin: 0 10px; 
            transition: all 0.3s ease;
        }
        .btn-primary { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; 
        }
        .btn-primary:hover { 
            transform: translateY(-2px); 
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4); 
        }
        .btn-secondary { 
            background: #f8f9fa; 
            color: #6c757d; 
            border: 2px solid #e9ecef; 
        }
        .btn-secondary:hover { 
            background: #e9ecef; 
        }
        .support-info { 
            background: #f8f9fa; 
            border-radius: 8px; 
            padding: 20px; 
            margin-top: 30px; 
            border-left: 4px solid #667eea;
        }
        .support-title { 
            font-weight: bold; 
            color: #333; 
            margin-bottom: 10px; 
        }
        .support-text { 
            color: #6c757d; 
            font-size: 14px; 
            line-height: 1.5; 
        }
        .support-link { 
            color: #667eea; 
            text-decoration: none; 
        }
        .support-link:hover { 
            text-decoration: underline; 
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <span class="icon">${isSuccess ? '✅' : '❌'}</span>
            <div class="title">${isSuccess ? 'Email Verified!' : 'Verification Failed'}</div>
            <div class="subtitle">Taskopedia Account ${isSuccess ? 'Activation' : 'Verification'}</div>
        </div>
        
        <div class="content">
            <div class="message">${message}</div>
            
            <div class="actions">
                ${isSuccess ? 
                    '<a href="https://taskopedia.com/login" class="btn btn-primary">Continue to Login</a>' :
                    '<a href="https://taskopedia.com/register" class="btn btn-primary">Try Again</a>'
                }
                <a href="https://taskopedia.com" class="btn btn-secondary">Go to Homepage</a>
            </div>
            
            <div class="support-info">
                <div class="support-title">Need Help?</div>
                <div class="support-text">
                    If you're experiencing issues with email verification or have any questions, 
                    please don't hesitate to contact our support team at 
                    <a href="mailto:support@taskopedia.com" class="support-link">support@taskopedia.com</a>
                    <br><br>
                    Our team is here to help you get started with Taskopedia!
                </div>
            </div>
        </div>
    </div>
    
    <script>
        // Auto redirect after 10 seconds for successful verification
        ${isSuccess ? `
        setTimeout(() => {
            window.location.href = 'https://taskopedia.com/login';
        }, 10000);
        ` : ''}
    </script>
</body>
</html>
  `;
};

import { html } from 'hono/html';
import type { FC } from 'hono/jsx';

export const Layout: FC<{ title?: string; children?: any }> = (props) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{props.title || 'Contact App'}</title>
        <script src="https://unpkg.com/htmx.org@2.0.3" integrity="sha384-0895/pl2MU10Hqc6jd4RvrthNlDiE9U1tWmX7WRESftEDRosgxNsQG/Ze9YMRzHq" crossorigin="anonymous"></script>
        <style dangerouslySetInnerHTML={{ __html: `
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f5f5f5;
            padding: 20px;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }

          h1 {
            color: #2c3e50;
            margin-bottom: 10px;
          }

          .subtitle {
            color: #7f8c8d;
            margin-bottom: 30px;
          }

          .search-bar {
            margin-bottom: 20px;
            display: flex;
            gap: 10px;
          }

          input[type="text"],
          input[type="email"],
          input[type="tel"] {
            flex: 1;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 14px;
          }

          button, .btn {
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 14px;
            text-decoration: none;
            display: inline-block;
            transition: background-color 0.2s;
          }

          .btn-primary {
            background: #3498db;
            color: white;
          }

          .btn-primary:hover {
            background: #2980b9;
          }

          .btn-success {
            background: #2ecc71;
            color: white;
          }

          .btn-success:hover {
            background: #27ae60;
          }

          .btn-danger {
            background: #e74c3c;
            color: white;
          }

          .btn-danger:hover {
            background: #c0392b;
          }

          .btn-secondary {
            background: #95a5a6;
            color: white;
          }

          .btn-secondary:hover {
            background: #7f8c8d;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }

          th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
          }

          th {
            background: #f8f9fa;
            font-weight: 600;
            color: #2c3e50;
          }

          tr:hover {
            background: #f8f9fa;
          }

          .actions {
            display: flex;
            gap: 5px;
          }

          .form-group {
            margin-bottom: 15px;
          }

          label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: #2c3e50;
          }

          .form-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
          }

          .error {
            color: #e74c3c;
            font-size: 12px;
            margin-top: 5px;
          }

          .success {
            color: #2ecc71;
            padding: 10px;
            background: #d5f4e6;
            border-radius: 4px;
            margin-bottom: 20px;
          }

          .htmx-indicator {
            display: none;
          }

          .htmx-request .htmx-indicator {
            display: inline;
          }

          .htmx-request.htmx-indicator {
            display: inline;
          }

          .loading {
            color: #7f8c8d;
            font-style: italic;
          }

          .empty-state {
            text-align: center;
            padding: 40px;
            color: #7f8c8d;
          }

          .stats {
            background: #ecf0f1;
            padding: 15px;
            border-radius: 4px;
            margin-bottom: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .benchmark-link {
            margin-left: 20px;
          }
        `}} />
      </head>
      <body>
        <div class="container">
          {props.children}
        </div>
      </body>
    </html>
  );
};

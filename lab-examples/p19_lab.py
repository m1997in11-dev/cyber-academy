from html import escape

def render_comment(value):
    if not isinstance(value, str) or not 1 <= len(value) <= 200:
        raise ValueError('Invalid comment')
    return '<p>' + escape(value, quote=True) + '</p>'

if __name__ == '__main__':
    print(render_comment('<b>Training</b>'))
